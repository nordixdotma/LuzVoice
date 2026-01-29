import React from 'react';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { Text, StyleSheet, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/Home/HomeScreen';
import ScheduleScreen from '../screens/Schedule/ScheduleScreen';
import RecordScreen from '../screens/Record/RecordScreen';
import AppHeader from '../components/AppHeader';

const Tab = createBottomTabNavigator();

/**
 * Custom Tab Icon component with background circle
 */
const TabIcon = ({ name, focused }: { name: any, focused: boolean }) => {
  return (
    <View style={[
      styles.iconContainer,
      { backgroundColor: focused ? '#fe0000' : 'transparent' }
    ]}>
      <Ionicons 
        name={name} 
        size={24} 
        color={focused ? '#ffffff' : '#ffffff'} 
      />
    </View>
  );
};

/**
 * Custom Tab Bar Component
 */
const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  return (
    <View style={styles.tabBarContainer}>
      <View style={styles.tabBarWrapper}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          let iconName: any;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Schedule') iconName = 'calendar';
          else if (route.name === 'Record') iconName = 'mic';

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={onPress}
              style={styles.tabItem}
              activeOpacity={0.7}
            >
              <TabIcon name={iconName} focused={isFocused} />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: 'transparent',
  },
};

/**
 * AppNavigator Component
 * 
 * Floating bottom tab navigation for the main app.
 */
const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer theme={MyTheme}>
      <Tab.Navigator
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Schedule" component={ScheduleScreen} />
        <Tab.Screen name="Record" component={RecordScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  // Main container that positions the bar at the bottom
  tabBarContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  // The actual pill-shaped bar
  tabBarWrapper: {
    flexDirection: 'row',
    backgroundColor: '#000000',
    borderRadius: 40,
    paddingVertical: 10, // Increased from 10
    paddingHorizontal: 10, // Increased from 15
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  tabItem: {
    paddingHorizontal: 1, // Increased further for better spacing
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30, // Added to prevent any pointy press feedback
  },
  iconContainer: {
    width: 56, // Increased from 48
    height: 56, // Increased from 48
    borderRadius: 28, // Perfect circle (half of 52)
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', // Ensure background doesn't bleed out
  },
  placeholderContainer: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    fontSize: 24,
    color: '#000000',
  },
});

export default AppNavigator;
