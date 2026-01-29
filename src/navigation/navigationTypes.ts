/**
 * Navigation Types
 * 
 * Type definitions for React Navigation.
 * These types provide type safety for navigation params.
 * 
 * TODO: Update with actual screen params when implementing navigation
 */

// Root stack navigator params
export type RootStackParamList = {
  Home: undefined;
  Recording: undefined;
  Schedule: { messageId?: string };
  Settings: undefined;
};

// Auth stack navigator params
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: { email?: string };
};

// Bottom tab navigator params
export type BottomTabParamList = {
  HomeTab: undefined;
  ScheduleTab: undefined;
};

// Declare global navigation types for useNavigation hook
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
