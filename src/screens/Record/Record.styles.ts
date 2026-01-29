import { StyleSheet } from 'react-native';

/**
 * Record Screen Styles
 */
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 60, // Reduced space
  },
  timerText: {
    fontSize: 48, // Reduced from 64
    fontFamily: 'Inter_400Regular',
    color: '#000000',
    marginBottom: 20, // Reduced from 40
    fontVariant: ['tabular-nums'],
  },
  statusText: {
    fontSize: 14, // Reduced from 18
    color: '#666666',
    fontFamily: 'Inter_400Regular',
    marginBottom: 10, // Reduced from 20
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  recordButtonContainer: {
    width: 100, // Reduced from 120
    height: 100, // Reduced from 120
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30, // Reduced from 40
  },
  recordButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fe0000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseCircle: {
     position: 'absolute',
     width: 100,
     height: 100,
     borderRadius: 50,
     backgroundColor: '#fe0000',
     opacity: 0.3,
  },
  recordingActive: {
    backgroundColor: '#ff0000', // Brighter red when recording
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,
  },
  controlButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
