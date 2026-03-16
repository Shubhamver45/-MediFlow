/* ═══════════════════════════════════════════════
   MediFlow Cloud — Application Configuration
   All values are driven by environment variables.
   Define them in your .env file (copy .env.example).
   ═══════════════════════════════════════════════ */

export const APP_CONFIG = {
  /** Display title shown in browser tab and main header */
  appTitle: import.meta.env.VITE_APP_TITLE ?? 'MediFlow Cloud',

  /** Full legal name of the hospital / organisation */
  hospitalName: import.meta.env.VITE_HOSPITAL_NAME ?? 'Your Hospital Name',

  /** Short tagline displayed beneath the hospital name on the login screen */
  hospitalTagline: import.meta.env.VITE_HOSPITAL_TAGLINE ?? 'Hospital Resource & Analytics Platform',

  /**
   * Authentication mode.
   *   'demo' — localStorage seed accounts (development / demo only).
   *   'api'  — delegates to VITE_API_BASE_URL /auth/login or AWS Cognito.
   *
   * ⚠️  Always set VITE_AUTH_MODE=api in production deployments.
   *     Demo mode stores credentials in the browser — never use with real patient data.
   */
  authMode: import.meta.env.VITE_AUTH_MODE ?? 'api',

  /** Backend API base URL (required when authMode = 'api') */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? null,

  /** Relative path for login endpoint when authMode = 'api' */
  apiLoginPath: import.meta.env.VITE_API_LOGIN_PATH ?? '/auth/login',

  /** Relative path for refresh endpoint when authMode = 'api' */
  apiRefreshPath: import.meta.env.VITE_API_REFRESH_PATH ?? '/auth/refresh',

  /** Relative path for logout endpoint when authMode = 'api' */
  apiLogoutPath: import.meta.env.VITE_API_LOGOUT_PATH ?? '/auth/logout',

  /**
   * Clock skew tolerance in seconds for token expiry checks.
   * Session is considered expired slightly early to avoid edge-case requests.
   */
  sessionClockSkewSec: Number(import.meta.env.VITE_SESSION_CLOCK_SKEW_SEC ?? 30),

  /** AWS Cognito User Pool ID (required when authMode = 'cognito') */
  cognitoUserPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID ?? null,

  /** AWS Cognito App Client ID */
  cognitoClientId: import.meta.env.VITE_COGNITO_CLIENT_ID ?? null,

  /**
   * Prefix used for all localStorage keys.
   * Change per deployment to avoid key collisions between environments.
   */
  storagePrefix: import.meta.env.VITE_STORAGE_PREFIX ?? 'mediflow',

  /** Show demo credentials block on login page (dev/demo only) */
  showDemoCredentials: (import.meta.env.VITE_SHOW_DEMO_CREDENTIALS ?? 'false') === 'true',
};

/** Derived localStorage key names — always use these instead of raw strings */
export const STORAGE_KEYS = {
  auth:  `${APP_CONFIG.storagePrefix}_auth`,
  users: `${APP_CONFIG.storagePrefix}_users`,
  data:  `${APP_CONFIG.storagePrefix}_data`,
};
