import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const RideDetailsScreen = ({ navigation, route }) => {
  const { ride } = route.params || {
    app: 'Rapido',
    icon: 'R',
    color: '#FFD700',
    serviceType: 'Auto',
    arrivalTime: '3 min',
    rating: '4.2',
    currentPrice: '₹45',
    driverName: 'Rajesh Kumar',
    vehicleNumber: 'KA-01-AB-1234',
    vehicleModel: 'Bajaj RE Auto',
  };

  const handleProceedToBook = () => {
    Alert.alert(
      'Redirect to App',
      `Opening ${ride.app} to complete your booking`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open App', onPress: () => navigation.navigate('MainTabs') },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Ride Details</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Map Preview */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map" size={48} color="#4A90E2" />
            <Text style={styles.mapText}>Route Preview</Text>
            <Text style={styles.mapSubtext}>2.1 km • 8-12 min</Text>
          </View>
        </View>

        {/* Ride Info Card */}
        <View style={styles.rideCard}>
          <View style={styles.rideHeader}>
            <View style={[styles.appIcon, { backgroundColor: ride.color }]}>
              <Text style={styles.appIconText}>{ride.icon}</Text>
            </View>
            <View style={styles.rideInfo}>
              <Text style={styles.appName}>{ride.app}</Text>
              <Text style={styles.serviceType}>{ride.serviceType}</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{ride.currentPrice}</Text>
            </View>
          </View>

          {/* Driver Info */}
          <View style={styles.driverSection}>
            <Text style={styles.sectionTitle}>Driver Details</Text>
            <View style={styles.driverInfo}>
              <View style={styles.driverAvatar}>
                <Ionicons name="person" size={24} color="#4A90E2" />
              </View>
              <View style={styles.driverDetails}>
                <Text style={styles.driverName}>{ride.driverName}</Text>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                  <Text style={styles.rating}>{ride.rating}</Text>
                  <Text style={styles.ratingText}>• {ride.arrivalTime} away</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Vehicle Info */}
          <View style={styles.vehicleSection}>
            <Text style={styles.sectionTitle}>Vehicle Details</Text>
            <View style={styles.vehicleInfo}>
              <Ionicons name="car" size={20} color="#4A90E2" />
              <View style={styles.vehicleDetails}>
                <Text style={styles.vehicleModel}>{ride.vehicleModel}</Text>
                <Text style={styles.vehicleNumber}>{ride.vehicleNumber}</Text>
              </View>
            </View>
          </View>

          {/* Price Breakdown */}
          <View style={styles.priceSection}>
            <Text style={styles.sectionTitle}>Price Breakdown</Text>
            <View style={styles.priceBreakdown}>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Base Fare</Text>
                <Text style={styles.priceValue}>₹35</Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Distance (2.1 km)</Text>
                <Text style={styles.priceValue}>₹8</Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Time (8 min)</Text>
                <Text style={styles.priceValue}>₹2</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.priceRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalPrice}>{ride.currentPrice}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.secondaryButton}>
            <Ionicons name="call" size={20} color="#4A90E2" />
            <Text style={styles.secondaryButtonText}>Call Driver</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleProceedToBook}
          >
            <LinearGradient
              colors={['#4A90E2', '#50C878']}
              style={styles.gradientButton}
            >
              <Text style={styles.primaryButtonText}>
                Proceed to Book in {ride.app}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  placeholder: {
    width: 40,
  },
  mapContainer: {
    height: 200,
    backgroundColor: '#E8F4FD',
    borderRadius: 16,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholder: {
    alignItems: 'center',
  },
  mapText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginTop: 8,
  },
  mapSubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  rideCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  rideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  appIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  appIconText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  rideInfo: {
    flex: 1,
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  serviceType: {
    fontSize: 16,
    color: '#666',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  driverSection: {
    marginBottom: 24,
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F0F8FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  driverDetails: {
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginLeft: 4,
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  vehicleSection: {
    marginBottom: 24,
  },
  vehicleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleDetails: {
    marginLeft: 16,
  },
  vehicleModel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  vehicleNumber: {
    fontSize: 14,
    color: '#666',
  },
  priceSection: {
    marginBottom: 20,
  },
  priceBreakdown: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  divider: {
    height: 1,
    backgroundColor: '#E1E5E9',
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  actionButtons: {
    gap: 12,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#4A90E2',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  secondaryButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#4A90E2',
  },
  primaryButton: {
    marginTop: 8,
  },
  gradientButton: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default RideDetailsScreen;
