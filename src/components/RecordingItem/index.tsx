import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Share, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { styles } from './styles';
import { Recording } from '../../types';
import { formatDate, formatDuration } from '../../utils/formatters';

interface RecordingItemProps {
  recording: Recording;
  onDelete: (id: string) => void;
}

const RecordingItem: React.FC<RecordingItemProps> = ({ recording, onDelete }) => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  const handlePlayPause = async () => {
    try {
      if (sound) {
        if (isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
      } else {
        setIsLoading(true);
        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: recording.uri },
          { shouldPlay: true },
          onPlaybackStatusUpdate
        );
        setSound(newSound);
        setIsPlaying(true);
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Error playing sound', error);
      setIsLoading(false);
      Alert.alert('Error', 'Could not play audio file');
    }
  };

  const onPlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setPosition(status.positionMillis);
      setIsPlaying(status.isPlaying);
      if (status.didJustFinish) {
        setIsPlaying(false);
        setPosition(0);
        sound?.setPositionAsync(0);
      }
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        url: recording.uri,
        message: `Listen to this recording: ${recording.title}`,
      });
    } catch (error) {
      Alert.alert('Error', 'Could not share file');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Recording',
      'Are you sure you want to delete this recording?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive', 
          onPress: () => onDelete(recording.id) 
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>{recording.title}</Text>
        <Text style={styles.date}>{formatDate(recording.date)} • {formatDuration(recording.duration)}</Text>
      </View>
      
      <View style={styles.controls}>
        <TouchableOpacity onPress={handlePlayPause} style={styles.iconButton}>
          {isLoading ? (
             <ActivityIndicator size="small" color="#fe0000" />
          ) : (
             <Ionicons name={isPlaying ? "pause-circle" : "play-circle"} size={36} color="#fe0000" />
          )}
        </TouchableOpacity>
        
        <TouchableOpacity onPress={handleShare} style={styles.iconButton}>
          <Ionicons name="share-outline" size={24} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleDelete} style={styles.iconButton}>
          <Ionicons name="trash-outline" size={24} color="#666" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RecordingItem;
