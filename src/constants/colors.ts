/**
 * Color Constants
 * 
 * Centralized color palette for the app.
 * Supports light and dark themes.
 * 
 * TODO: Customize colors to match LuzVoice branding
 */

export const colors = {
  light: {
    // Primary colors
    primary: '#6c5ce7',
    primaryLight: '#a29bfe',
    primaryDark: '#5b4cdb',

    // Background colors
    background: '#ffffff',
    backgroundSecondary: '#f5f5f5',
    surface: '#ffffff',

    // Text colors
    text: 'black',
    textSecondary: '#666666',
    textMuted: '#999999',

    // Status colors
    success: '#00b894',
    warning: '#fdcb6e',
    error: '#e74c3c',
    info: '#0984e3',

    // Border & divider
    border: '#e0e0e0',
    divider: '#eeeeee',

    // Recording specific
    recordingActive: '#e74c3c',
    waveform: '#6c5ce7',
  },

  dark: {
    // Primary colors
    primary: '#a29bfe',
    primaryLight: '#dfe6e9',
    primaryDark: '#6c5ce7',

    // Background colors
    background: 'black',
    backgroundSecondary: '#16213e',
    surface: '#0f0f23',

    // Text colors
    text: '#eaeaea',
    textSecondary: '#a1a1a1',
    textMuted: '#666666',

    // Status colors
    success: '#00b894',
    warning: '#fdcb6e',
    error: '#ff6b6b',
    info: '#74b9ff',

    // Border & divider
    border: '#2d2d44',
    divider: '#2d2d44',

    // Recording specific
    recordingActive: '#ff6b6b',
    waveform: '#a29bfe',
  },
} as const;

export type ColorPalette = typeof colors.light;
export type ThemeColors = keyof typeof colors;
