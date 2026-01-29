import { useState, useCallback, useEffect } from 'react';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import { Platform } from 'react-native';

export interface RecorderState {
  isRecording: boolean;
  duration: number; // in seconds
  uri: string | null;
  metering: number; // -160 to 0
}

export const useAudioRecorder = () => {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [uri, setUri] = useState<string | null>(null);
  const [metering, setMetering] = useState(-160);
  const [permissionResponse, requestPermission] = Audio.usePermissions();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording && recording) {
      interval = setInterval(async () => {
        const status = await recording.getStatusAsync();
        if (status.isRecording) {
            setDuration(status.durationMillis / 1000);
            // @ts-ignore - metering is available on status but sometimes TS complains
            if (status.metering !== undefined) {
               setMetering(status.metering);
            }
        }
      }, 100); // Update every 100ms
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording, recording]);

  const startRecording = async () => {
    try {
      if (permissionResponse?.status !== 'granted') {
        console.log('Requesting permission..');
        const permission = await requestPermission();
        if (permission.status !== 'granted') {
            alert('Permission to access microphone is required!');
            return;
        }
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      console.log('Starting recording..');
      const { recording } = await Audio.Recording.createAsync(
         Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      
      setRecording(recording);
      setIsRecording(true);
      setDuration(0);
      setUri(null);
      console.log('Recording started');
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  };

  const stopRecording = async () => {
    console.log('Stopping recording..');
    if (!recording) return null;
    
    setIsRecording(false);
    try {
        await recording.stopAndUnloadAsync();
        const uri = recording.getURI(); 
        console.log('Recording stopped and stored at', uri);
        setRecording(null);
        setUri(uri);
        return uri;
    } catch (error) {
        console.error('Failed to stop recording', error);
        return null;
    }
  };

  return {
    startRecording,
    stopRecording,
    isRecording,
    duration,
    uri,
    metering,
    hasPermission: permissionResponse?.status === 'granted',
  };
};
