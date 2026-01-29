import { StyleSheet } from 'react-native';

/**
 * Home Screen Styles
 */
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 100,
  },
  header: {
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  welcomeText: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    color: '#000000',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
    marginBottom: 12,
    marginTop: 20,
    paddingHorizontal: 20,
  },
  scheduledBanner: {
    backgroundColor: '#fff0f0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#fe0000',
  },
  scheduledTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fe0000',
    marginBottom: 4,
  },
  scheduledText: {
    fontSize: 16,
    color: '#111',
  },
  quickRecordButton: {
    padding: 8,
    backgroundColor: '#fe0000',
    borderRadius: 20,
  },
});
