import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Animated, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './Record.styles';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import { StorageService } from '../../services/storageService';
import { formatDuration } from '../../utils/formatters';
import AppHeader from '../../components/AppHeader';

const RecordScreen: React.FC = () => {
  const { 
    startRecording, 
    stopRecording, 
    isRecording, 
    duration, 
    uri,
    hasPermission 
  } = useAudioRecorder();

  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isRecording) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.5,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isRecording, pulseAnim]);

  // Handle auto-save when recording stops
  useEffect(() => {
    const saveRecording = async () => {
      if (uri) {
        try {
          const timestamp = new Date();
          const title = `Luz-${timestamp.getFullYear()}-${(timestamp.getMonth() + 1).toString().padStart(2, '0')}-${timestamp.getDate().toString().padStart(2, '0')}-${timestamp.getHours().toString().padStart(2, '0')}${timestamp.getMinutes().toString().padStart(2, '0')}`;
          
          await StorageService.saveRecording({
            id: Date.now().toString(),
            uri,
            title,
            duration: duration * 1000,
            date: timestamp.toISOString(),
          });
          
          Alert.alert('Recording Saved', `Saved as ${title}`);
        } catch (error) {
          Alert.alert('Error', 'Failed to save recording');
        }
      }
    };

    if (!isRecording && uri) {
      saveRecording();
    }
  }, [uri, isRecording]);

  const handleToggleRecord = async () => {
    if (isRecording) {
      await stopRecording();
    } else {
      await startRecording();
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <AppHeader />
        <View style={styles.content}>
        
        <Text style={styles.statusText}>
            {isRecording ? 'Recording...' : 'Ready to Record'}
        </Text>

        <Text style={styles.timerText}>
            {formatDuration(duration * 1000)}
        </Text>

        <View style={styles.recordButtonContainer}>
          {isRecording && (
            <Animated.View 
              style={[
                styles.pulseCircle,
                { transform: [{ scale: pulseAnim }] }
              ]} 
            />
          )}
          <TouchableOpacity 
            style={[styles.recordButton, isRecording && styles.recordingActive]}
            onPress={handleToggleRecord}
            activeOpacity={0.8}
          >
             <Ionicons 
                name={isRecording ? "stop" : "mic"} 
                size={40} 
                color="white" 
             />
          </TouchableOpacity>
        </View>

        </View>
      </ScrollView>
    </View>
  );
};

export default RecordScreen;

