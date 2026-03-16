/* ═══════════════════════════════════════════════
   MediFlow Cloud — data.js
   Central re-export hub.
   All values are defined in src/config/ and driven
   by environment variables.  Import from here as
   before — no other file needs to change its paths.
   ═══════════════════════════════════════════════ */

export { THEME as C, FONTS as F } from './config/theme.config.js';
export { NAV_ITEMS }               from './config/nav.config.js';

// ─────────────────────────────────────────────────────────────────────
// NOTE: All data constants that were previously in this file (DASHBOARD_KPIS,
// PATIENT_VOLUME_DATA, etc.) have been moved to src/config/seed.data.js.
// Runtime data is provided by DataContext — import from there, not here.
// ─────────────────────────────────────────────────────────────────────



export { SEED_DATA } from './config/seed.data.js';
