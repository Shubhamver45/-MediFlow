/* ═══════════════════════════════════════════════
   MediFlow Cloud — Theme / Design Tokens
   Override primary branding via .env (see .env.example).
   All other values are fixed design-system constants.
   ═══════════════════════════════════════════════ */

export const THEME = {
  pageBg:     import.meta.env.VITE_COLOR_PAGE_BG  ?? '#f0f7f6',
  cardBg:     '#ffffff',
  sidebar:    import.meta.env.VITE_COLOR_SIDEBAR   ?? '#002f34',
  primary:    import.meta.env.VITE_COLOR_PRIMARY   ?? '#0d5153',
  mint:       import.meta.env.VITE_COLOR_ACCENT    ?? '#72e4a0',
  warning:    import.meta.env.VITE_COLOR_WARNING   ?? '#f5a623',
  danger:     import.meta.env.VITE_COLOR_DANGER    ?? '#e8455a',
  bodyText:   '#1a3a3c',
  muted:      '#4a8a8e',
  cardBorder: '#c8e8df',
  info:       '#0d9baa',
};

export const FONTS = {
  display: "'Playfair Display', serif",
  body:    "'DM Sans', sans-serif",
  mono:    "'DM Mono', monospace",
};
