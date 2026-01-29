/**
 * useTheme Hook
 * 
 * Custom hook for theme management (dark/light mode).
 * 
 * TODO: Implement with:
 * - AsyncStorage for persistence
 * - System theme detection
 * - Redux integration
 */

import { useState, useCallback, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { colors } from '../constants/colors';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface Theme {
  mode: ThemeMode;
  colors: {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    background: string;
    backgroundSecondary: string;
    surface: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    border: string;
    divider: string;
    recordingActive: string;
    waveform: string;
  };
  isDark: boolean;
}

export interface UseThemeReturn {
  theme: Theme;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

/**
 * Hook for managing app theme
 */
export const useTheme = (): UseThemeReturn => {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>('system');

  const isDark = useMemo(() => {
    if (mode === 'system') {
      return systemColorScheme === 'dark';
    }
    return mode === 'dark';
  }, [mode, systemColorScheme]);

  const theme: Theme = useMemo(
    () => ({
      mode,
      colors: isDark ? colors.dark : colors.light,
      isDark,
    }),
    [mode, isDark]
  );

  const setTheme = useCallback((newMode: ThemeMode) => {
    setMode(newMode);
    // TODO: Persist to AsyncStorage
  }, []);

  const toggleTheme = useCallback(() => {
    setMode((current) => (current === 'dark' ? 'light' : 'dark'));
    // TODO: Persist to AsyncStorage
  }, []);

  return {
    theme,
    setTheme,
    toggleTheme,
  };
};

export default useTheme;
