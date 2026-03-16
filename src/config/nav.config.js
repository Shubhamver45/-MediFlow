/* ═══════════════════════════════════════════════
   MediFlow Cloud — Navigation Items
   Add, remove or reorder entries here to control
   which modules appear in the sidebar / bottom nav.
   ═══════════════════════════════════════════════ */

export const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',             icon: '⬡', short: 'Home'    },
  { id: 'readmissions', label: 'Readmission Analytics', icon: '↻', short: 'Readmit' },
  { id: 'geospatial',   label: 'Geospatial Hotspots',   icon: '◎', short: 'Map'     },
  { id: 'resources',    label: 'Bed & Staff',            icon: '▦', short: 'Beds'    },
  { id: 'explorer',     label: 'Data Lake Explorer',     icon: '⌕', short: 'SQL'     },
  { id: 'compliance',   label: 'Compliance Center',      icon: '⛨', short: 'Comply'  },
  { id: 'architecture', label: 'Architecture',           icon: '⬢', short: 'Arch'    },
  { id: 'settings',     label: 'Profile Settings',       icon: '⚙', short: 'Profile' },
];
