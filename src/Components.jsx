import React, { useState, useEffect } from 'react';
import { C, F } from './data';

/* ═══════════ Card (white, with gradient top bar) ═══════════ */
export function Card({ children, style, className = '', noPad, ...props }) {
  return (
    <div
      className={`mf-card ${className}`}
      style={{
        background: C.cardBg,
        border: `1px solid ${C.cardBorder}`,
        borderRadius: 16,
        padding: noPad ? 0 : 20,
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
      {...props}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: `linear-gradient(90deg, ${C.mint}, ${C.primary})`,
      }} />
      {children}
    </div>
  );
}

/* ═══════════ Dark Card ═══════════ */
export function CardDark({ children, style, className = '', ...props }) {
  return (
    <div
      className={`mf-card ${className}`}
      style={{
        background: C.sidebar,
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        padding: 20,
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

/* ═══════════ Custom Recharts Tooltip ═══════════ */
export function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: C.sidebar,
      border: `1px solid ${C.cardBorder}`,
      borderRadius: 10,
      padding: '10px 14px',
      boxShadow: '0 4px 12px rgba(0,47,52,0.15)',
    }}>
      <div style={{ fontFamily: F.body, fontSize: 11, color: C.mint, marginBottom: 6, fontWeight: 600 }}>
        {label}
      </div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color || C.primary, flexShrink: 0 }} />
          <span style={{ fontFamily: F.body, fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>
            {p.name}: <span style={{ color: '#fff', fontWeight: 600 }}>{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/* ═══════════ Count-Up Animation ═══════════ */
export function CountUp({ end, duration = 1200, decimals = 0 }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const startTime = Date.now();
    let raf;
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, duration]);
  if (decimals > 0) return value.toFixed(decimals);
  return Math.round(value).toLocaleString();
}

/* ═══════════ Section Title ═══════════ */
export function SectionTitle({ children }) {
  return (
    <div style={{
      fontFamily: F.display,
      fontSize: 'clamp(14px, 1.5vw, 16px)',
      fontWeight: 700,
      color: C.primary,
      marginBottom: 12,
    }}>
      {children}
    </div>
  );
}

/* ═══════════ Capacity bar color helper ═══════════ */
export function capacityColor(pct) {
  if (pct > 85) return C.danger;
  if (pct >= 70) return C.warning;
  return C.primary;
}
