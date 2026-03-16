import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { C, F } from './data';
import { APP_CONFIG } from './config/app.config.js';
import { SEED_USERS } from './config/users.config.js';

/* ═══════════════════════════════════════════════
   MediFlow Cloud — Login Page
   Professional, brand-consistent authentication screen
   ═══════════════════════════════════════════════ */

export default function LoginPage() {
  const { login, loginError } = useAuth();
  const showDemoCredentials = APP_CONFIG.authMode === 'demo' && APP_CONFIG.showDemoCredentials;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const pwValid = password.length >= 8;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!emailValid || !pwValid) return;
    setLoading(true);
    await login(email, password);
    setLoading(false);
  };

  const fieldStyle = (valid, isTouched) => ({
    width: '100%', padding: '12px 14px', borderRadius: 10,
    border: `1.5px solid ${isTouched && !valid ? C.danger : C.cardBorder}`,
    fontFamily: F.body, fontSize: 14, color: C.bodyText,
    outline: 'none', background: C.pageBg,
    transition: 'border-color 0.2s',
  });

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: `linear-gradient(135deg, ${C.sidebar} 0%, #0a3d40 50%, ${C.primary} 100%)`,
      padding: 20,
      backgroundImage: `radial-gradient(circle, rgba(114,228,160,0.06) 1px, transparent 1px)`,
      backgroundSize: '24px 24px',
    }}>
      <div className="anim-up" style={{
        width: '100%', maxWidth: 420, background: C.cardBg,
        borderRadius: 20, padding: 'clamp(28px, 5vw, 44px)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Top gradient bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 4,
          background: `linear-gradient(90deg, ${C.mint}, ${C.primary})`,
        }} />

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%', margin: '0 auto 14px',
            background: `linear-gradient(135deg, ${C.mint}, ${C.info})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26, color: '#fff', fontWeight: 700,
            boxShadow: `0 8px 24px ${C.mint}44`,
          }}>✚</div>
          <div style={{ fontFamily: F.display, fontSize: 24, fontWeight: 800, color: C.primary }}>
            {APP_CONFIG.appTitle}
          </div>
          <div style={{ fontFamily: F.body, fontSize: 11, color: C.muted, marginTop: 4 }}>
            {APP_CONFIG.hospitalName}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} autoComplete="off">
          {/* Email */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontFamily: F.body, fontSize: 12, fontWeight: 600, color: C.bodyText, marginBottom: 6 }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onBlur={() => setTouched(p => ({ ...p, email: true }))}
              placeholder={`you@${APP_CONFIG.hospitalName.toLowerCase().replace(/\s+/g, '')}.com`}
              aria-label="Email address"
              autoComplete="username"
              style={fieldStyle(emailValid, touched.email)}
              onFocus={e => { e.currentTarget.style.borderColor = C.mint; }}
            />
            {touched.email && !emailValid && (
              <span style={{ fontFamily: F.body, fontSize: 11, color: C.danger, marginTop: 4, display: 'block' }}>
                Please enter a valid email address.
              </span>
            )}
          </div>

          {/* Password */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontFamily: F.body, fontSize: 12, fontWeight: 600, color: C.bodyText, marginBottom: 6 }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                onBlur={() => setTouched(p => ({ ...p, password: true }))}
                placeholder="Enter your password"
                aria-label="Password"
                autoComplete="current-password"
                style={{ ...fieldStyle(pwValid, touched.password), paddingRight: 42 }}
                onFocus={e => { e.currentTarget.style.borderColor = C.mint; }}
              />
              <button
                type="button"
                onClick={() => setShowPw(p => !p)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  fontSize: 16, color: C.muted, padding: 4,
                }}
              >{showPw ? '🙈' : '👁️'}</button>
            </div>
            {touched.password && !pwValid && (
              <span style={{ fontFamily: F.body, fontSize: 11, color: C.danger, marginTop: 4, display: 'block' }}>
                Password must be at least 8 characters.
              </span>
            )}
          </div>

          {/* Server error */}
          {loginError && (
            <div style={{
              background: `${C.danger}08`, border: `1px solid ${C.danger}33`,
              borderRadius: 10, padding: '10px 14px', marginBottom: 16,
              fontFamily: F.body, fontSize: 12, color: C.danger,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ fontSize: 14 }}>⚠</span> {loginError}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            aria-label="Sign in"
            style={{
              width: '100%', padding: '13px 0', borderRadius: 10, border: 'none',
              background: loading ? C.muted : C.primary, color: '#fff',
              fontFamily: F.body, fontSize: 14, fontWeight: 600,
              cursor: loading ? 'wait' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'background 0.2s',
            }}
          >
            {loading && (
              <span style={{
                width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)',
                borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block',
                animation: 'spin 0.7s linear infinite',
              }} />
            )}
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        {/* Demo credentials hint (dev/demo only) */}
        {showDemoCredentials && (
          <div style={{
            marginTop: 24, padding: '14px 16px', borderRadius: 10,
            background: `${C.primary}08`, border: `1px solid ${C.cardBorder}`,
          }}>
            <div style={{ fontFamily: F.body, fontSize: 11, fontWeight: 600, color: C.primary, marginBottom: 8 }}>
              Demo Credentials
            </div>
            {SEED_USERS.map(d => (
              <div key={d.email} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '4px 0', flexWrap: 'wrap', gap: 4,
              }}>
                <span style={{ fontFamily: F.mono, fontSize: 10, color: C.muted }}>
                  {d.email}
                </span>
                <span style={{
                  fontFamily: F.mono, fontSize: 10, color: C.primary,
                  background: `${C.mint}15`, padding: '1px 6px', borderRadius: 4,
                }}>{d.password}</span>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: 20, textAlign: 'center',
          fontFamily: F.body, fontSize: 10, color: C.muted,
        }}>
          © 2026 {APP_CONFIG.hospitalName}. All rights reserved.
        </div>
      </div>
    </div>
  );
}
