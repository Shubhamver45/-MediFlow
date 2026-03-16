import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { C, F, NAV_ITEMS } from './data';
import { APP_CONFIG } from './config/app.config.js';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import LoginPage from './LoginPage';
import ProfileSettings from './ProfileSettings';
import Module01 from './modules/Module01';
import Module02 from './modules/Module02';
import Module03 from './modules/Module03';
import Module04 from './modules/Module04';
import Module05 from './modules/Module05';
import Module06 from './modules/Module06';
import Module07 from './modules/Module07';

/* ═══════════════════════════════════════════════
   Injected CSS — animations, responsive, global
   ═══════════════════════════════════════════════ */
const INJECTED_CSS = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;scroll-behavior:smooth}
body{font-family:'DM Sans',sans-serif;background:${C.pageBg};color:${C.bodyText};overflow-x:hidden}

.mf-main{
  background-image:radial-gradient(circle,rgba(13,81,83,0.15) 1px,transparent 1px);
  background-size:24px 24px;
}

.mf-card{transition:transform 0.25s ease,box-shadow 0.25s ease}
.mf-card:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(13,81,83,0.1)}

@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes mintGlow{0%,100%{box-shadow:0 0 8px #72e4a055}50%{box-shadow:0 0 18px #72e4a0AA}}
@keyframes shimmer{from{background-position:-600px 0}to{background-position:600px 0}}
@keyframes borderPulse{0%,100%{border-color:#e8455a44}50%{border-color:#e8455aAA}}
@keyframes redGlow{0%,100%{box-shadow:0 0 6px #e8455a33}50%{box-shadow:0 0 14px #e8455a77}}
@keyframes connectorPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.4;transform:scale(1.3)}}

.anim-up{animation:fadeUp 0.4s ease both}
.anim-up-1{animation:fadeUp 0.4s ease 0.07s both}
.anim-up-2{animation:fadeUp 0.4s ease 0.14s both}
.anim-up-3{animation:fadeUp 0.4s ease 0.21s both}
.anim-up-4{animation:fadeUp 0.4s ease 0.28s both}

::-webkit-scrollbar{width:6px;height:6px}
::-webkit-scrollbar-track{background:${C.pageBg}}
::-webkit-scrollbar-thumb{background:${C.cardBorder};border-radius:3px}

.mf-kpi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}

@media(max-width:1200px){
  .mf-kpi-grid{grid-template-columns:repeat(2,1fr)}
  .mf-split{grid-template-columns:1fr!important}
}
@media(max-width:900px){
  .mf-sidebar{transform:translateX(-100%)}
  .mf-sidebar.open{transform:translateX(0)}
  .mf-main{margin-left:0!important;padding-bottom:72px!important}
  .mf-header{left:0!important}
  .mf-bottom-nav{display:flex!important}
  .mf-hamburger{display:flex!important}
}
@media(max-width:768px){
  .mf-split{grid-template-columns:1fr!important}
  .mf-grid-2{grid-template-columns:1fr!important}
}
@media(max-width:480px){
  .mf-kpi-grid{grid-template-columns:repeat(2,1fr)}
  .mf-main{padding:12px!important;padding-top:70px!important;padding-bottom:72px!important}
}
`;

/* ═══════════════════════════════════════════════
   App — Single Default Export
   ═══════════════════════════════════════════════ */
export default function App() {
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [clock, setClock] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  /* Inject global styles once */
  useEffect(() => {
    document.title = APP_CONFIG.appTitle;
    const style = document.createElement('style');
    style.textContent = INJECTED_CSS;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  /* Live clock */
  useEffect(() => {
    const tick = () => {
      setClock(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const navigate = useCallback((id) => {
    setActivePage(id);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeNav = useMemo(() => NAV_ITEMS.find(n => n.id === activePage), [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Module01 />;
      case 'readmissions': return <Module02 />;
      case 'geospatial': return <Module03 />;
      case 'resources': return <Module04 />;
      case 'explorer': return <Module05 />;
      case 'compliance': return <Module06 />;
      case 'architecture': return <Module07 />;
      case 'settings': return <ProfileSettings />;
      default: return <Module01 />;
    }
  };

  /* ═══ Auth gate — show login when not authenticated ═══ */
  if (!user) return <LoginPage />;

  return (
    <div style={{ minHeight: '100vh', background: C.pageBg }}>
      {/* ═══ Sidebar Overlay (mobile) ═══ */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === 'Escape' && setSidebarOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 998,
          }}
        />
      )}

      {/* ═══ SIDEBAR ═══ */}
      <aside
        className={`mf-sidebar ${sidebarOpen ? 'open' : ''}`}
        style={{
          position: 'fixed', top: 0, left: 0, bottom: 0, width: 240,
          background: C.sidebar, zIndex: 999,
          display: 'flex', flexDirection: 'column',
          transition: 'transform 0.3s ease',
        }}
      >
        {/* Logo */}
        <div style={{ padding: '24px 20px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, #72e4a0, #0d9baa)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 700, fontSize: 18,
            }}>✚</div>
            <span style={{ fontFamily: F.display, color: '#fff', fontSize: 20, fontWeight: 700 }}>
              {APP_CONFIG.appTitle}
            </span>
          </div>
          <div style={{ fontFamily: F.body, fontSize: 10, color: C.mint, marginTop: 4, letterSpacing: 1.5 }}>
            CLOUD ● v2.4.1
          </div>
          <div style={{ fontFamily: F.body, fontSize: 9, color: 'rgba(255,255,255,0.4)', marginTop: 6 }}>
            Powered by {APP_CONFIG.hospitalName}
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '8px 0' }}>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              aria-label={item.label}
              aria-current={activePage === item.id ? 'page' : undefined}
              onClick={() => navigate(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                width: '100%', padding: '11px 20px', border: 'none',
                background: activePage === item.id ? 'rgba(114,228,160,0.08)' : 'transparent',
                borderLeft: activePage === item.id ? `3px solid ${C.mint}` : '3px solid transparent',
                color: activePage === item.id ? C.mint : 'rgba(255,255,255,0.6)',
                fontFamily: F.body, fontSize: 13, fontWeight: 500,
                cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s',
              }}
            >
              <span style={{ fontSize: 16, width: 20, textAlign: 'center' }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'linear-gradient(135deg, #0d5153, #72e4a0)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: 12, fontWeight: 600, fontFamily: F.body,
            }}>{user.initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: '#fff', fontSize: 12, fontWeight: 500, fontFamily: F.body, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.name}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%', background: C.mint,
                  animation: 'pulse 2s ease infinite', display: 'inline-block',
                }} />
                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, fontFamily: F.body }}>
                  {user.role}
                </span>
              </div>
            </div>
            <button
              onClick={() => { addToast('Signed out', 'info'); setTimeout(() => logout(), 400); }}
              aria-label="Sign out"
              title="Sign out"
              style={{
                background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)',
                cursor: 'pointer', fontSize: 16, padding: 4, borderRadius: 6,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = C.danger; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
            >⏻</button>
          </div>
        </div>
      </aside>

      {/* ═══ HEADER ═══ */}
      <header
        className="mf-header"
        style={{
          position: 'fixed', top: 0, right: 0, left: 240, height: 58, zIndex: 99,
          background: 'rgba(240,247,246,0.96)', backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${C.cardBorder}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 24px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            className="mf-hamburger"
            onClick={() => setSidebarOpen(o => !o)}
            aria-label="Toggle sidebar"
            style={{
              display: 'none', alignItems: 'center', justifyContent: 'center',
              width: 36, height: 36, border: 'none', background: 'transparent',
              fontSize: 20, cursor: 'pointer', color: C.primary, borderRadius: 10,
            }}
          >☰</button>
          <div>
            <div style={{
              fontFamily: F.display,
              fontSize: 'clamp(15px, 1.8vw, 18px)',
              fontWeight: 700, color: C.primary,
            }}>
              {activeNav?.label}
            </div>
            <div style={{ fontFamily: F.body, fontSize: 11, color: C.muted }}>
              {APP_CONFIG.appTitle} / {activeNav?.label}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontFamily: F.mono, fontSize: 13, color: C.muted }}>
            {clock}
          </span>
          <span style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(114,228,160,0.1)', padding: '4px 10px',
            borderRadius: 20, fontSize: 11, color: C.primary, fontFamily: F.body,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%', background: C.mint,
              animation: 'pulse 2s ease infinite', display: 'inline-block',
            }} />
            All Systems OK
          </span>
          <button aria-label="Notifications" style={{
            position: 'relative', background: 'transparent', border: 'none',
            fontSize: 18, cursor: 'pointer', color: C.primary,
          }}>
            🔔
            <span style={{
              position: 'absolute', top: -4, right: -6, width: 16, height: 16,
              borderRadius: '50%', background: C.danger, color: '#fff',
              fontSize: 9, fontWeight: 700, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontFamily: F.body,
            }}>3</span>
          </button>

          {/* User avatar + dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowUserMenu(m => !m)}
              aria-label="User menu"
              style={{
                display: 'flex', alignItems: 'center', gap: 8, border: 'none',
                background: 'transparent', cursor: 'pointer', padding: '4px 0',
              }}
            >
              <div style={{
                width: 30, height: 30, borderRadius: '50%',
                background: `linear-gradient(135deg, ${C.primary}, ${C.mint})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: 11, fontWeight: 600, fontFamily: F.body,
              }}>{user.initials}</div>
              <span style={{ fontFamily: F.body, fontSize: 12, fontWeight: 500, color: C.bodyText }}>
                {user.name.split(' ')[0]}
              </span>
            </button>
            {showUserMenu && (
              <>
                <div onClick={() => setShowUserMenu(false)} style={{ position: 'fixed', inset: 0, zIndex: 100 }} />
                <div style={{
                  position: 'absolute', top: '100%', right: 0, marginTop: 8,
                  background: '#fff', borderRadius: 12, padding: 6, minWidth: 180,
                  boxShadow: '0 8px 30px rgba(0,0,0,0.12)', border: `1px solid ${C.cardBorder}`,
                  zIndex: 101, animation: 'fadeUp 0.15s ease',
                }}>
                  <div style={{ padding: '10px 12px', borderBottom: `1px solid ${C.pageBg}` }}>
                    <div style={{ fontFamily: F.body, fontSize: 12, fontWeight: 600, color: C.bodyText }}>{user.name}</div>
                    <div style={{ fontFamily: F.mono, fontSize: 10, color: C.muted }}>{user.email}</div>
                  </div>
                  <button
                    onClick={() => { navigate('settings'); setShowUserMenu(false); }}
                    style={{
                      width: '100%', padding: '8px 12px', border: 'none', background: 'transparent',
                      textAlign: 'left', fontFamily: F.body, fontSize: 12, color: C.bodyText,
                      cursor: 'pointer', borderRadius: 8, display: 'flex', gap: 8, alignItems: 'center',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = C.pageBg; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                  >⚙ Profile Settings</button>
                  <button
                    onClick={() => { addToast('Signed out', 'info'); setShowUserMenu(false); setTimeout(() => logout(), 400); }}
                    style={{
                      width: '100%', padding: '8px 12px', border: 'none', background: 'transparent',
                      textAlign: 'left', fontFamily: F.body, fontSize: 12, color: C.danger,
                      cursor: 'pointer', borderRadius: 8, display: 'flex', gap: 8, alignItems: 'center',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = `${C.danger}08`; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                  >⏻ Sign Out</button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ═══ MAIN CONTENT ═══ */}
      <main
        className="mf-main"
        style={{
          marginLeft: 240,
          paddingTop: 82,
          paddingBottom: 24,
          paddingLeft: 24,
          paddingRight: 24,
          minHeight: '100vh',
        }}
      >
        <div style={{ maxWidth: 1440, margin: '0 auto' }}>
          {renderPage()}
        </div>
      </main>

      {/* ═══ MOBILE BOTTOM NAV ═══ */}
      <nav
        className="mf-bottom-nav"
        style={{
          display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0,
          height: 56, background: C.sidebar,
          borderTop: '1px solid rgba(255,255,255,0.07)',
          zIndex: 999, alignItems: 'center', justifyContent: 'space-around',
        }}
      >
        {NAV_ITEMS.slice(0, 6).map(item => (
          <button
            key={item.id}
            onClick={() => navigate(item.id)}
            aria-label={item.label}
            aria-current={activePage === item.id ? 'page' : undefined}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 2, border: 'none', background: 'transparent',
              color: activePage === item.id ? C.mint : 'rgba(255,255,255,0.4)',
              fontSize: 16, cursor: 'pointer', padding: '6px 8px',
              minWidth: 44, minHeight: 44, fontFamily: F.body,
            }}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <span style={{ fontSize: 9, fontWeight: 500 }}>{item.short}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
