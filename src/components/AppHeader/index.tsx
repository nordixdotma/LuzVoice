import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**
 * AppHeader Component
 * 
 * Displays the app name on the left and logo on the right.
 */
const AppHeader: React.FC = () => {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={styles.container}>
      <Text style={styles.appName}>LuzVoice</Text>
      <Image
        source={require('../../assets/images/whitelogo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'transparent',
  },
  appName: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
  },
  logo: {
    width: 40,
    height: 40,
  },
});

export default AppHeader;
