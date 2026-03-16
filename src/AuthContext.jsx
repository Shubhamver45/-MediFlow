import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { APP_CONFIG, STORAGE_KEYS } from './config/app.config.js';
import { SEED_USERS } from './config/users.config.js';

/* ═══════════════════════════════════════════════
   MediFlow Cloud — Auth Context
   Manages user authentication, profile, and session.
   Uses localStorage for persistence across refreshes.
   ═══════════════════════════════════════════════ */

const AuthContext = createContext(null);

const STORAGE_KEY = STORAGE_KEYS.auth;
const USERS_KEY = STORAGE_KEYS.users;

function toAbsoluteUrl(baseUrl, path) {
  if (!baseUrl || !path) return null;
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

function isExpired(expiresAt) {
  if (!expiresAt) return false;
  const skewMs = Math.max(0, APP_CONFIG.sessionClockSkewSec * 1000);
  return Date.now() >= (expiresAt - skewMs);
}

function safeInitials(name, email) {
  const source = (name || '').trim();
  if (!source) return (email || 'U').slice(0, 2).toUpperCase();
  const words = source.split(/\s+/).filter(Boolean);
  if (words.length >= 2) return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
  return source.slice(0, 2).toUpperCase();
}

function normalizeApiSession(payload, emailFallback = '') {
  const root = payload?.data && typeof payload.data === 'object' ? payload.data : payload;
  const accessToken = root?.accessToken ?? root?.token ?? root?.idToken ?? root?.jwt ?? null;
  const refreshToken = root?.refreshToken ?? root?.refresh_token ?? null;
  const expiresIn = Number(root?.expiresIn ?? root?.expires_in ?? root?.ttl ?? 3600);
  const explicitExpiresAt = Number(root?.expiresAt ?? root?.expires_at ?? 0);
  const expiresAt = explicitExpiresAt > 0 ? explicitExpiresAt : Date.now() + (Number.isFinite(expiresIn) ? expiresIn : 3600) * 1000;
  const candidateUser = root?.user ?? root?.profile ?? null;
  const name = candidateUser?.name ?? root?.name ?? 'Hospital User';
  const role = candidateUser?.role ?? root?.role ?? 'Authenticated User';
  const department = candidateUser?.department ?? root?.department ?? '';
  const email = candidateUser?.email ?? root?.email ?? emailFallback;

  const user = {
    id: candidateUser?.id ?? root?.userId ?? root?.sub ?? email ?? 'user',
    name,
    role,
    department,
    email,
    phone: candidateUser?.phone ?? root?.phone ?? '',
    avatar: candidateUser?.avatar ?? null,
    initials: safeInitials(name, email),
    lastLogin: new Date().toISOString(),
  };

  return { accessToken, refreshToken, expiresAt, user };
}

function getStoredUsers() {
  if (APP_CONFIG.authMode !== 'demo') return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  localStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS));
  return SEED_USERS;
}

function getStoredSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return null;
}

function saveSession(session) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(getStoredUsers);
  const [session, setSession] = useState(() => {
    const stored = getStoredSession();
    if (!stored) return null;
    if (APP_CONFIG.authMode === 'demo') return stored;
    if (isExpired(stored.expiresAt)) {
      clearSession();
      return null;
    }
    return stored;
  });
  const [user, setUser] = useState(() => {
    const session = getStoredSession();
    if (!session) return null;
    if (APP_CONFIG.authMode === 'demo') {
      const allUsers = getStoredUsers();
      return allUsers.find(u => u.id === session.id) || null;
    }
    if (isExpired(session.expiresAt)) {
      clearSession();
      return null;
    }
    return session.user || null;
  });
  const [loginError, setLoginError] = useState('');

  /* Persist users list whenever it changes */
  useEffect(() => {
    if (APP_CONFIG.authMode === 'demo') {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  }, [users]);

  useEffect(() => {
    if (!session?.expiresAt) return undefined;
    if (APP_CONFIG.authMode !== 'api') return undefined;
    const msLeft = Math.max(0, session.expiresAt - Date.now() - APP_CONFIG.sessionClockSkewSec * 1000);
    const timer = setTimeout(() => {
      setUser(null);
      setSession(null);
      clearSession();
      setLoginError('Your session has expired. Please sign in again.');
    }, msLeft);
    return () => clearTimeout(timer);
  }, [session]);

  const login = useCallback(async (email, password) => {
    setLoginError('');
    const trimmedEmail = email.trim().toLowerCase();

    if (APP_CONFIG.authMode === 'demo') {
      const found = users.find(u => u.email.toLowerCase() === trimmedEmail);
      if (!found) {
        setLoginError('No account found with this email.');
        return false;
      }
      if (found.password !== password) {
        setLoginError('Incorrect password.');
        return false;
      }
      const now = new Date().toISOString();
      const updated = { ...found, lastLogin: now };
      setUser(updated);
      setUsers(prev => prev.map(u => u.id === found.id ? updated : u));
      const demoSession = { id: found.id, user: updated };
      setSession(demoSession);
      saveSession(demoSession);
      return true;
    }

    if (APP_CONFIG.authMode === 'api') {
      if (!APP_CONFIG.apiBaseUrl) {
        setLoginError('API base URL is missing. Set VITE_API_BASE_URL in your environment.');
        return false;
      }
      const loginUrl = toAbsoluteUrl(APP_CONFIG.apiBaseUrl, APP_CONFIG.apiLoginPath);
      try {
        const resp = await fetch(loginUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: trimmedEmail, password }),
        });
        let payload = null;
        try { payload = await resp.json(); } catch { payload = {}; }
        if (!resp.ok) {
          const message = payload?.message || payload?.error || 'Sign-in failed. Please verify your credentials.';
          setLoginError(message);
          return false;
        }
        const normalized = normalizeApiSession(payload, trimmedEmail);
        if (!normalized.accessToken) {
          setLoginError('Auth API response is missing accessToken/token.');
          return false;
        }
        setUser(normalized.user);
        setSession(normalized);
        saveSession(normalized);
        return true;
      } catch {
        setLoginError('Unable to reach authentication service. Check API URL and network.');
        return false;
      }
    }

    setLoginError('Unsupported auth mode. Set VITE_AUTH_MODE=api or demo.');
    return false;
  }, [users]);

  const logout = useCallback(async () => {
    if (APP_CONFIG.authMode === 'api' && session?.accessToken && APP_CONFIG.apiBaseUrl) {
      const logoutUrl = toAbsoluteUrl(APP_CONFIG.apiBaseUrl, APP_CONFIG.apiLogoutPath);
      try {
        await fetch(logoutUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.accessToken}`,
          },
          body: JSON.stringify({ refreshToken: session.refreshToken || null }),
        });
      } catch {
        // Best-effort logout call; always clear local session regardless.
      }
    }
    setUser(null);
    setSession(null);
    clearSession();
  }, [session]);

  const updateProfile = useCallback((updates) => {
    setUser(prev => {
      if (!prev) return prev;
      const nameWords = (updates.name || prev.name).split(' ');
      const initials = nameWords.length >= 2
        ? (nameWords[0][0] + nameWords[nameWords.length - 1][0]).toUpperCase()
        : (updates.name || prev.name).slice(0, 2).toUpperCase();
      const updated = { ...prev, ...updates, initials };
      setUsers(all => {
        const newAll = all.map(u => u.id === updated.id ? updated : u);
        return newAll;
      });
      const nextSession = APP_CONFIG.authMode === 'demo'
        ? { id: updated.id, user: updated }
        : { ...(session || {}), user: updated };
      setSession(nextSession);
      saveSession(nextSession);
      return updated;
    });
  }, [session]);

  const changePassword = useCallback((currentPw, newPw) => {
    if (APP_CONFIG.authMode !== 'demo') {
      return 'Password updates are managed by your identity provider in production mode.';
    }
    if (!user) return 'Not logged in.';
    if (user.password !== currentPw) return 'Current password is incorrect.';
    if (newPw.length < 8) return 'New password must be at least 8 characters.';
    updateProfile({ password: newPw });
    return '';
  }, [user, updateProfile]);

  return (
    <AuthContext.Provider value={{ user, users, session, login, logout, loginError, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
