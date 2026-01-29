import { StyleSheet } from 'react-native';

/**
 * Schedule Screen Styles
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
    paddingBottom: 80,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16, // Reduced from 20
    marginTop: 10, // Reduced from 20
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24, // Reduced from 28
    fontFamily: 'Inter_700Bold',
    color: '#000000',
  },
  addButton: {
    backgroundColor: '#fe0000',
    paddingHorizontal: 16,
    paddingVertical: 6, // Reduced from 8
    borderRadius: 20,
  },
  addButtonText: {
    color: 'white',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14, // Added
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    marginTop: 40,
    fontSize: 14, // Reduced from 16
    fontFamily: 'Inter_400Regular',
  },
  scheduleItem: {
    backgroundColor: 'white',
    padding: 14, // Reduced from 16
    borderRadius: 12,
    marginBottom: 10, // Reduced from 12
    marginHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 }, // Reduced shadow
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  scheduleTime: {
    fontSize: 16, // Reduced from 18
    fontFamily: 'Inter_600SemiBold',
    color: '#111',
  },
  scheduleName: {
    fontSize: 13, // Reduced from 14
    color: '#666',
    fontFamily: 'Inter_400Regular',
    marginTop: 2, // Reduced from 4
  },
  deleteButton: {
    padding: 6, // Reduced from 8
  },
  // Modal styles
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 350, // Reduced from 400
  },
  modalTitle: {
    fontSize: 18, // Reduced from 20
    fontWeight: 'bold',
    marginBottom: 16, // Reduced from 20
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#eee', // Lighter border
    borderRadius: 12,
    padding: 14, // Reduced from 16
    fontSize: 14, // Reduced from 16
    marginBottom: 16, // Reduced from 20
  },
  label: {
    fontSize: 13, // Reduced from 14
    fontWeight: '600',
    color: '#666',
    marginBottom: 6, // Reduced from 8
  },
  dateButton: {
    backgroundColor: '#f9f9f9', // Lighter background
    padding: 14, // Reduced from 16
    borderRadius: 12,
    marginBottom: 16, // Reduced from 20
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  dateButtonText: {
    fontSize: 14, // Reduced from 16
    color: '#111',
  },
  saveButton: {
    backgroundColor: '#fe0000',
    padding: 14, // Reduced from 16
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10, // Reduced from 20
  },
  saveButtonText: {
    color: 'white',
    fontSize: 15, // Reduced from 16
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 12, // Reduced from 16
    alignItems: 'center',
    marginTop: 4, // Reduced from 10
  },
  cancelButtonText: {
    color: '#999', // Lighter text
    fontSize: 14, // Reduced from 16
  },
});
