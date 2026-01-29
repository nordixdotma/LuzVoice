import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import { Recording, Schedule } from '../types';

const RECORDINGS_KEY = '@luzvoice_recordings';
const SCHEDULES_KEY = '@luzvoice_schedules';
// Storage service for managing recordings and schedules

export const StorageService = {
  // --- Recordings ---

  async saveRecording(recording: Recording): Promise<void> {
    try {
      const existing = await this.getRecordings();
      const updated = [recording, ...existing];
      await AsyncStorage.setItem(RECORDINGS_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving recording:', error);
      throw error;
    }
  },

  async getRecordings(): Promise<Recording[]> {
    try {
      const json = await AsyncStorage.getItem(RECORDINGS_KEY);
      return json ? JSON.parse(json) : [];
    } catch (error) {
      console.error('Error getting recordings:', error);
      return [];
    }
  },

  async deleteRecording(id: string): Promise<void> {
    try {
      const existing = await this.getRecordings();
      const recordingToDelete = existing.find(r => r.id === id);
      
      // Remove from metadata
      const updated = existing.filter(r => r.id !== id);
      await AsyncStorage.setItem(RECORDINGS_KEY, JSON.stringify(updated));

      // Remove file from filesystem if it exists
      if (recordingToDelete?.uri) {
        const fileInfo = await FileSystem.getInfoAsync(recordingToDelete.uri);
        if (fileInfo.exists) {
          await FileSystem.deleteAsync(recordingToDelete.uri);
        }
      }
    } catch (error) {
      console.error('Error deleting recording:', error);
      throw error;
    }
  },

  // --- Schedules ---

  async saveSchedule(schedule: Schedule): Promise<void> {
    try {
      const existing = await this.getSchedules();
      const updated = [...existing, schedule];
      await AsyncStorage.setItem(SCHEDULES_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving schedule:', error);
      throw error;
    }
  },

  async getSchedules(): Promise<Schedule[]> {
    try {
      const json = await AsyncStorage.getItem(SCHEDULES_KEY);
      return json ? JSON.parse(json) : [];
    } catch (error) {
      console.error('Error getting schedules:', error);
      return [];
    }
  },

  async deleteSchedule(id: string): Promise<void> {
    try {
      const existing = await this.getSchedules();
      const updated = existing.filter(s => s.id !== id);
      await AsyncStorage.setItem(SCHEDULES_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error deleting schedule:', error);
      throw error;
    }
  }
};
