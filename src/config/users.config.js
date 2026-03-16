/* ═══════════════════════════════════════════════
   MediFlow Cloud — Demo Seed Users
   ⚠️  DEMO / DEVELOPMENT USE ONLY.

   In production, set VITE_AUTH_MODE=api and replace
   this entirely with AWS Cognito, your hospital's SSO,
   or an OIDC-compliant identity provider.

   Credentials are read from environment variables so
   they are NEVER committed to source control.
   See .env.example for the full list of required keys.
   ═══════════════════════════════════════════════ */

export const SEED_USERS = [
  {
    id: 'u1',
    email:      import.meta.env.VITE_DEMO_ADMIN_EMAIL ?? '',
    password:   import.meta.env.VITE_DEMO_ADMIN_PASS  ?? '',
    name:       import.meta.env.VITE_DEMO_ADMIN_NAME  ?? 'Admin User',
    role:       'Hospital Administrator',
    department: 'Administration',
    phone:      '',
    avatar:     null,
    initials:   'AU',
    lastLogin:  null,
  },
  {
    id: 'u2',
    email:      import.meta.env.VITE_DEMO_ANALYST_EMAIL ?? '',
    password:   import.meta.env.VITE_DEMO_ANALYST_PASS  ?? '',
    name:       import.meta.env.VITE_DEMO_ANALYST_NAME  ?? 'Data Analyst',
    role:       'Data Analyst',
    department: 'Analytics',
    phone:      '',
    avatar:     null,
    initials:   'DA',
    lastLogin:  null,
  },
  {
    id: 'u3',
    email:      import.meta.env.VITE_DEMO_DOCTOR_EMAIL ?? '',
    password:   import.meta.env.VITE_DEMO_DOCTOR_PASS  ?? '',
    name:       import.meta.env.VITE_DEMO_DOCTOR_NAME  ?? 'Senior Doctor',
    role:       'Senior Doctor',
    department: import.meta.env.VITE_DEMO_DOCTOR_DEPT  ?? 'Cardiology',
    phone:      '',
    avatar:     null,
    initials:   'SD',
    lastLogin:  null,
  },
];
