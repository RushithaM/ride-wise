import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Import screens
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeScreen from './src/screens/HomeScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import RideDetailsScreen from './src/screens/RideDetailsScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import ProfileScreen from './src/screens/ProfileScreen';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('login');

  const navigateTo = (screen) => {
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen navigateTo={navigateTo} setIsAuthenticated={setIsAuthenticated} />;
      case 'signup':
        return <SignupScreen navigateTo={navigateTo} setIsAuthenticated={setIsAuthenticated} />;
      case 'home':
        return <HomeScreen navigateTo={navigateTo} />;
      case 'results':
        return <ResultsScreen navigateTo={navigateTo} />;
      case 'rideDetails':
        return <RideDetailsScreen navigateTo={navigateTo} />;
      case 'history':
        return <HistoryScreen navigateTo={navigateTo} />;
      case 'profile':
        return <ProfileScreen navigateTo={navigateTo} setIsAuthenticated={setIsAuthenticated} />;
      default:
        return <LoginScreen navigateTo={navigateTo} setIsAuthenticated={setIsAuthenticated} />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      {renderScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
});
