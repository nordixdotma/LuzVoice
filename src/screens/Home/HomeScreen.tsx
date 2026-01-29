import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './Home.styles';
import { StorageService } from '../../services/storageService';
import { Recording, Schedule } from '../../types';
import RecordingItem from '../../components/RecordingItem';
import EmptyState from '../../components/EmptyState';
import AppHeader from '../../components/AppHeader';
import { formatDate } from '../../utils/formatters';

/**
 * HomeScreen Component
 * 
 * Displays:
 * 1. Next Scheduled Recording (Banner)
 * 2. List of Saved Recordings (Playable items)
 */
const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const recs = await StorageService.getRecordings();
      setRecordings(recs);
    } catch (error) {
      console.error('Error loading home data:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleDelete = async (id: string) => {
    await StorageService.deleteRecording(id);
    loadData(); // Refresh list
  };

  const renderHeader = () => (
    <View>
      <AppHeader />
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Hello, Dexter</Text>
          <Text style={styles.subtitle}>Ready to record your memories?</Text>
        </View>
        <TouchableOpacity 
          style={styles.quickRecordButton}
          onPress={() => navigation.navigate('Record')}
        >
          <Ionicons name="mic" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Recent Recordings</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={recordings}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: 20 }}>
            <RecordingItem 
              recording={item} 
              onDelete={handleDelete} 
            />
          </View>
        )}
        contentContainerStyle={styles.contentContainer}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <EmptyState 
            icon="mic-outline" 
            title="No Recordings Yet" 
            description="Your recorded voice messages will appear here." 
          />
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fe0000" />
        }
      />
    </View>
  );
};

export default HomeScreen;
