import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, TextInput, Platform, Alert, Switch } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { styles } from './Schedule.styles';
import { StorageService } from '../../services/storageService';
import { Schedule } from '../../types';
import AppHeader from '../../components/AppHeader';

const ScheduleScreen: React.FC = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  
  // New Schedule State
  const [title, setTitle] = useState('');
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date(new Date().getTime() + 60 * 60 * 1000)); // Default +1 hour
  const [repeatEveryday, setRepeatEveryday] = useState(true);
  const [showPicker, setShowPicker] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<'start' | 'end'>('start');

  const loadSchedules = async () => {
    try {
      const data = await StorageService.getSchedules();
      setSchedules(data.sort((a, b) => a.startTime.localeCompare(b.startTime)));
    } catch (error) {
      console.error('Error loading schedules:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadSchedules();
    }, [])
  );

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Please enter a title for the recording.');
      return;
    }

    const startStr = formatTime(startTime);
    const endStr = formatTime(endTime);

    try {
      await StorageService.saveSchedule({
        id: Date.now().toString(),
        title,
        startTime: startStr,
        endTime: endStr,
        repeatEveryday
      });
      setModalVisible(false);
      resetForm();
      loadSchedules();
    } catch (error) {
      Alert.alert('Error', 'Failed to save schedule');
    }
  };

  const resetForm = () => {
      setTitle('');
      setStartTime(new Date());
      setEndTime(new Date(new Date().getTime() + 60 * 60 * 1000));
      setRepeatEveryday(true);
  };

  const handleDelete = async (id: string) => {
    Alert.alert('Delete', 'Remove this schedule?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
         await StorageService.deleteSchedule(id);
         loadSchedules();
      }}
    ]);
  };

  const onChangeTime = (event: any, selectedDate?: Date) => {
    setShowPicker(Platform.OS === 'ios');
    if (selectedDate) {
      if (pickerTarget === 'start') {
          setStartTime(selectedDate);
          // Auto-adjust end time to maintain period if needed, or just let user set it.
      } else {
          setEndTime(selectedDate);
      }
    }
  };

  const openPicker = (target: 'start' | 'end') => {
      setPickerTarget(target);
      setShowPicker(true);
  };

  const formatTime = (date: Date) => {
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.contentContainer}>
          <FlatList 
            data={schedules}
            keyExtractor={item => item.id}
            ListHeaderComponent={
              <View>
                <AppHeader />
                <View style={styles.headerRow}>
                  <Text style={styles.title}>Scheduled</Text>
                  <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
                    <Text style={styles.addButtonText}>+ Add New</Text>
                  </TouchableOpacity>
                </View>
              </View>
            }
            renderItem={({ item }) => (
              <View style={styles.scheduleItem}>
                <View>
                  <Text style={styles.scheduleTime}>{item.startTime} - {item.endTime}</Text>
                  <Text style={styles.scheduleName}>{item.title} {item.repeatEveryday ? '• Everyday' : ''}</Text>
                </View>
                <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
                  <Ionicons name="trash-outline" size={20} color="#ff3b30" />
                </TouchableOpacity>
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No recordings scheduled.</Text>
            }
          />
        </View>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>New Schedule</Text>
              
              <Text style={styles.label}>Title</Text>
              <TextInput 
                style={styles.input} 
                placeholder="e.g. Daily Check-in" 
                value={title}
                onChangeText={setTitle}
              />

              <View style={{ flexDirection: 'row', gap: 15, marginBottom: 15 }}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.label}>Start Time</Text>
                    <TouchableOpacity style={styles.dateButton} onPress={() => openPicker('start')}>
                        <Text style={styles.dateButtonText}>{formatTime(startTime)}</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.label}>End Time</Text>
                    <TouchableOpacity style={styles.dateButton} onPress={() => openPicker('end')}>
                        <Text style={styles.dateButtonText}>{formatTime(endTime)}</Text>
                    </TouchableOpacity>
                  </View>
              </View>
              
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <Text style={styles.label}>Repeat Everyday</Text>
                  <Switch 
                    value={repeatEveryday} 
                    onValueChange={setRepeatEveryday}
                    trackColor={{ false: '#767577', true: '#fe0000' }}
                  />
              </View>

              {showPicker && (
                <DateTimePicker
                  value={pickerTarget === 'start' ? startTime : endTime}
                  mode="time"
                  is24Hour={true}
                  display="default"
                  onChange={onChangeTime}
                />
              )}

              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save Schedule</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </View>
    </View>
  );
};

export default ScheduleScreen;
