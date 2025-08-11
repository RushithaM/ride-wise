import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Dimensions,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigateTo }) => {
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [selectedApps, setSelectedApps] = useState(['Uber', 'Ola']);

  const rideApps = [
    { id: 'Uber', name: 'Uber', icon: 'U', color: '#000000' },
    { id: 'Ola', name: 'Ola', icon: 'O', color: '#00D4AA' },
    { id: 'Rapido', name: 'Rapido', icon: 'R', color: '#FF6B35' },
    { id: 'NammaYatri', name: 'Namma Yatri', icon: 'N', color: '#E74C3C' },
  ];

  const toggleAppSelection = (appId) => {
    if (selectedApps.includes(appId)) {
      setSelectedApps(selectedApps.filter(id => id !== appId));
    } else {
      setSelectedApps([...selectedApps, appId]);
    }
  };

  const handleComparePrices = () => {
    if (!fromLocation || !toLocation) {
      Alert.alert('Error', 'Please enter both locations');
      return;
    }
    if (selectedApps.length === 0) {
      Alert.alert('Error', 'Please select at least one app to compare');
      return;
    }
    // Navigate to results screen
    navigateTo('results');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <Text style={styles.title}>Find Your Ride</Text>
                <Text style={styles.subtitle}>Compare prices across platforms</Text>
              </View>
              <LinearGradient
                colors={['#4A90E2', '#50C878']}
                style={styles.headerButton}
              >
                <Text style={styles.headerButtonText}>RC</Text>
              </LinearGradient>
            </View>

            {/* Location Input Section */}
            <View style={styles.card}>
              <View style={styles.inputContainer}>
                <View style={styles.inputWrapper}>
                  <Ionicons name="location" size={20} color="#00D4AA" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="From: Current location"
                    placeholderTextColor="#999"
                    value={fromLocation}
                    onChangeText={setFromLocation}
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <View style={styles.inputContainer}>
                <View style={styles.inputWrapper}>
                  <Ionicons name="navigate" size={20} color="#E74C3C" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="To: Where are you going?"
                    placeholderTextColor="#999"
                    value={toLocation}
                    onChangeText={setToLocation}
                    autoCapitalize="none"
                  />
                </View>
              </View>
            </View>

            {/* App Selection Section */}
            <View style={styles.card}>
              <View style={styles.sectionHeader}>
                <Ionicons name="search" size={20} color="#2C3E50" style={styles.sectionIcon} />
                <Text style={styles.sectionTitle}>Select Apps to Compare</Text>
              </View>

              <View style={styles.appsGrid}>
                {rideApps.map((app) => (
                  <TouchableOpacity
                    key={app.id}
                    style={[
                      styles.appItem,
                      selectedApps.includes(app.id) && styles.appItemSelected
                    ]}
                    onPress={() => toggleAppSelection(app.id)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.appIcon, { backgroundColor: app.color }]}>
                      <Text style={styles.appIconText}>{app.icon}</Text>
                    </View>
                    <Text style={styles.appName}>{app.name}</Text>
                    {selectedApps.includes(app.id) && (
                      <View style={styles.checkmark}>
                        <Ionicons name="checkmark" size={16} color="white" />
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Compare Button */}
            <TouchableOpacity 
              style={styles.compareButton} 
              onPress={handleComparePrices}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#4A90E2', '#50C878']}
                style={styles.gradientButton}
              >
                <Ionicons name="search" size={20} color="white" style={styles.buttonIcon} />
                <Text style={styles.compareButtonText}>Compare Prices</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 20,
  },
  content: {
    paddingHorizontal: Math.max(20, width * 0.05),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  headerLeft: {
    flex: 1,
  },
  title: {
    fontSize: Math.min(28, width * 0.07),
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: Math.min(16, width * 0.04),
    color: '#7F8C8D',
    lineHeight: 20,
  },
  headerButton: {
    width: Math.min(48, width * 0.12),
    height: Math.min(48, width * 0.12),
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  headerButtonText: {
    color: 'white',
    fontSize: Math.min(18, width * 0.045),
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: Math.max(20, width * 0.05),
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: Math.max(14, height * 0.017),
    backgroundColor: '#FAFAFA',
    minHeight: Math.max(48, height * 0.06),
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: Math.min(16, width * 0.04),
    color: '#2C3E50',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionIcon: {
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: Math.min(18, width * 0.045),
    fontWeight: '600',
    color: '#2C3E50',
  },
  appsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  appItem: {
    width: (width - 80) / 2,
    alignItems: 'center',
    padding: Math.max(16, width * 0.04),
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    backgroundColor: 'white',
    marginBottom: 12,
    position: 'relative',
  },
  appItemSelected: {
    borderColor: '#4A90E2',
    borderWidth: 2,
  },
  appIcon: {
    width: Math.min(48, width * 0.12),
    height: Math.min(48, width * 0.12),
    borderRadius: Math.min(24, width * 0.06),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  appIconText: {
    color: 'white',
    fontSize: Math.min(20, width * 0.05),
    fontWeight: 'bold',
  },
  appName: {
    fontSize: Math.min(14, width * 0.035),
    color: '#2C3E50',
    fontWeight: '500',
    textAlign: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#4A90E2',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compareButton: {
    marginTop: 8,
    marginBottom: 20,
  },
  gradientButton: {
    borderRadius: 12,
    paddingVertical: Math.max(16, height * 0.02),
    alignItems: 'center',
    minHeight: Math.max(52, height * 0.065),
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: '#4A90E2',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonIcon: {
    marginRight: 8,
  },
  compareButtonText: {
    color: 'white',
    fontSize: Math.min(18, width * 0.045),
    fontWeight: '700',
  },
});

export default HomeScreen;
