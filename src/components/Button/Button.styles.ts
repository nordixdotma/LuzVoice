import { StyleSheet } from 'react-native';

/**
 * Button Component Styles
 * 
 * TODO: Add variant styles:
 * - Primary button (filled)
 * - Secondary button (outlined)
 * - Icon-only button (for recording)
 * - Disabled state styles
 */
export const styles = StyleSheet.create({
  button: {
    backgroundColor: '#6c5ce7',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
  },
  buttonPressed: {
    backgroundColor: '#5b4cdb',
    transform: [{ scale: 0.98 }],
  },
  buttonDisabled: {
    backgroundColor: '#a29bfe',
    opacity: 0.6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextDisabled: {
    color: '#e0e0e0',
  },
  // Variant: Secondary (outlined)
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#6c5ce7',
  },
  buttonSecondaryText: {
    color: '#6c5ce7',
  },
});
