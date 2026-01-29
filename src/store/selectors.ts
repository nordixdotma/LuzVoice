/**
 * Redux Selectors
 * 
 * Memoized selectors for accessing store state.
 * 
 * TODO: Implement with reselect or RTK's createSelector
 */

import { RootState } from './store';

// Auth selectors
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectCurrentUser = (state: RootState) => state.auth.user;

// UI selectors
export const selectTheme = (state: RootState) => state.ui.theme;
export const selectIsLoading = (state: RootState) => state.ui.isLoading;

// TODO: Add more selectors as slices are implemented:
// - selectRecordings
// - selectScheduledMessages
// - selectUserPreferences
