import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import SplashScreen from './screens/Splash/SplashScreen';
import AppNavigator from './navigation/AppNavigator';

import { Inter_400Regular, Inter_600SemiBold, Inter_700Bold, useFonts } from '@expo-google-fonts/inter';

/**
 * LuzVoice App
 * 
 * Main application component.
 * Shows splash screen for 3 seconds, then displays main app with navigation.
 */
export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  let [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const handleSplashFinish = () => {
    setIsLoading(false);
  };

  if (isLoading || !fontsLoaded) {
    return (
      <>
        <StatusBar style="light" />
        <SplashScreen onFinish={handleSplashFinish} />
      </>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <LinearGradient
          colors={['#fe0000', '#fe0000', 'white']}
          style={styles.gradient}
          locations={[0, 0.08, 0.16]}
        />
        <SafeAreaView style={styles.content} edges={['top']}>
          <StatusBar style="light" />
          <AppNavigator />
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
  },
  content: {
    flex: 1,
  },
});

