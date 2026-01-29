/**
 * Route Constants
 * 
 * Centralized route names for navigation.
 * Use these constants instead of hardcoding route names.
 */

export const ROUTES = {
  // Auth routes
  AUTH: {
    LOGIN: 'Login',
    REGISTER: 'Register',
    FORGOT_PASSWORD: 'ForgotPassword',
  },

  // Main app routes
  MAIN: {
    HOME: 'Home',
    SETTINGS: 'Settings',
  },

  // Recording routes
  RECORDING: {
    NEW: 'NewRecording',
    PREVIEW: 'RecordingPreview',
    EDIT: 'EditRecording',
  },

  // Schedule routes
  SCHEDULE: {
    LIST: 'ScheduleList',
    CREATE: 'CreateSchedule',
    EDIT: 'EditSchedule',
    DETAILS: 'ScheduleDetails',
  },

  // Tab routes
  TABS: {
    HOME: 'HomeTab',
    SCHEDULE: 'ScheduleTab',
  },
} as const;

// Type for route names
export type RouteNames = 
  | typeof ROUTES.AUTH[keyof typeof ROUTES.AUTH]
  | typeof ROUTES.MAIN[keyof typeof ROUTES.MAIN]
  | typeof ROUTES.RECORDING[keyof typeof ROUTES.RECORDING]
  | typeof ROUTES.SCHEDULE[keyof typeof ROUTES.SCHEDULE]
  | typeof ROUTES.TABS[keyof typeof ROUTES.TABS];
