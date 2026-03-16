/* ═══════════════════════════════════════════════
   MediFlow Cloud — Roles, Departments & Permissions
   Customise via environment variables (comma-separated
   strings). In production, synchronise these with
   your identity provider groups (e.g. AWS Cognito
   User Pool Groups, Azure AD roles).
   ═══════════════════════════════════════════════ */

/** User roles — should mirror your IdP group names */
export const ROLES = (
  import.meta.env.VITE_ROLES ?? 'Admin,Analyst,Doctor,Nurse,Auditor'
).split(',').map(r => r.trim());

/** Hospital departments — used in dropdowns, staff tables and filters */
export const DEPARTMENTS = (
  import.meta.env.VITE_DEPARTMENTS ??
  'Emergency,ICU,Cardiology,Oncology,General,Neurology,Orthopedics,Surgery'
).split(',').map(d => d.trim());

/** Granular permission labels (column headers in the Compliance access matrix) */
export const PERMISSIONS = [
  'View PHI',
  'Query Athena',
  'Export',
  'Modify IAM',
  'Manage S3',
];

/**
 * Access matrix — rows correspond to ROLES order, columns to PERMISSIONS order.
 * true = granted | false = denied
 *
 * IMPORTANT: This is a front-end display only. Enforce actual access control
 * with IAM policies and Cognito groups on the backend — never rely solely on
 * client-side permission checks for HIPAA-regulated data.
 */
export const ACCESS_MATRIX = [
  [true,  true,  true,  true,  true ],  // Admin
  [false, true,  true,  false, false],  // Analyst
  [true,  false, false, false, false],  // Doctor
  [false, false, false, false, false],  // Nurse
  [true,  false, false, false, false],  // Auditor
];
