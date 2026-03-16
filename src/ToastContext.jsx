import React, { createContext, useContext, useState, useCallback } from 'react';
import { C, F } from './data';

/* ═══════════════════════════════════════════════
   MediFlow Cloud — Toast Notification System
   ═══════════════════════════════════════════════ */

const ToastContext = createContext(null);

let toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success', duration = 3500) => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {/* Toast Container */}
      <div style={{
        position: 'fixed', top: 70, right: 20, zIndex: 10000,
        display: 'flex', flexDirection: 'column', gap: 8,
        maxWidth: 360, width: '100%', pointerEvents: 'none',
      }}>
        {toasts.map(t => {
          const colors = {
            success: { bg: `${C.mint}12`, border: `${C.mint}44`, text: C.primary, icon: '✓' },
            error: { bg: `${C.danger}12`, border: `${C.danger}44`, text: C.danger, icon: '✕' },
            warning: { bg: `${C.warning}12`, border: `${C.warning}44`, text: C.warning, icon: '⚠' },
            info: { bg: `${C.primary}12`, border: `${C.primary}44`, text: C.primary, icon: 'ℹ' },
          };
          const c = colors[t.type] || colors.info;
          return (
            <div
              key={t.id}
              className="anim-up"
              style={{
                background: C.cardBg, border: `1px solid ${c.border}`,
                borderRadius: 12, padding: '12px 16px',
                display: 'flex', alignItems: 'center', gap: 10,
                boxShadow: '0 8px 24px rgba(0,47,52,0.12)',
                pointerEvents: 'auto',
              }}
            >
              <span style={{
                width: 24, height: 24, borderRadius: '50%',
                background: c.bg, color: c.text,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700, flexShrink: 0,
              }}>{c.icon}</span>
              <span style={{ fontFamily: F.body, fontSize: 13, color: C.bodyText, flex: 1 }}>
                {t.message}
              </span>
              <button
                onClick={() => removeToast(t.id)}
                aria-label="Dismiss notification"
                style={{
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  color: C.muted, fontSize: 14, padding: 2, flexShrink: 0,
                }}
              >×</button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
