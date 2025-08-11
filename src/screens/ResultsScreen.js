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

const ResultsScreen = ({ navigation, route }) => {
  const { from, to } = route.params || { from: 'Koramangala', to: 'Indiranagar' };

  // Mock data for ride options
  const rideOptions = [
    {
      id: 1,
      app: 'Rapido',
      icon: 'R',
      color: '#FFD700',
      serviceType: 'Auto',
      arrivalTime: '3 min',
      rating: '4.2',
      originalPrice: '₹55',
      currentPrice: '₹45',
      savings: '₹10',
      isBestPrice: true,
    },
    {
      id: 2,
      app: 'Namma Yatri',
      icon: 'N',
      color: '#4A90E2',
      serviceType: 'Auto',
      arrivalTime: '5 min',
      rating: '4.5',
      currentPrice: '₹48',
    },
    {
      id: 3,
      app: 'Ola',
      icon: 'O',
      color: '#00A651',
      serviceType: 'Auto',
      arrivalTime: '4 min',
      rating: '4.1',
      currentPrice: '₹52',
    },
    {
      id: 4,
      app: 'Uber',
      icon: 'U',
      color: '#000000',
      serviceType: 'UberGo',
      arrivalTime: '6 min',
      rating: '4.2',
      currentPrice: '₹65',
    },
  ];

  const handleBookNow = (ride) => {
    Alert.alert(
      'Book Ride',
      `Redirecting to ${ride.app} to book your ride for ${ride.currentPrice}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Proceed', onPress: () => navigation.navigate('RideDetails', { ride }) },
      ]
    );
  };

  const handleViewRoute = () => {
    Alert.alert('View Route', 'Route details would be shown here');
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
          <View style={styles.headerCenter}>
            <Text style={styles.title}>Compare Results</Text>
            <Text style={styles.subtitle}>{from} to {to}</Text>
          </View>
          <View style={styles.placeholder} />
        </View>

        {/* Route Summary */}
        <View style={styles.routeCard}>
          <View style={styles.routeInfo}>
            <Ionicons name="location" size={20} color="#4A90E2" />
            <Text style={styles.routeText}>2.1 km • 8-12 min ride</Text>
          </View>
          <TouchableOpacity style={styles.viewRouteButton} onPress={handleViewRoute}>
            <Text style={styles.viewRouteText}>View Route</Text>
          </TouchableOpacity>
        </View>

        {/* Ride Options */}
        {rideOptions.map((ride, index) => (
          <View key={ride.id} style={styles.rideCard}>
            <View style={styles.rideHeader}>
              <View style={styles.rideInfo}>
                <View style={[styles.appIcon, { backgroundColor: ride.color }]}>
                  <Text style={styles.appIconText}>{ride.icon}</Text>
                </View>
                <View style={styles.rideDetails}>
                  <View style={styles.rideTitleRow}>
                    <Text style={styles.appName}>{ride.app}</Text>
                    {ride.isBestPrice && (
                      <View style={styles.bestPriceTag}>
                        <Text style={styles.bestPriceText}>Best Price</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.serviceType}>{ride.serviceType}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.bookButton}
                onPress={() => handleBookNow(ride)}
              >
                <Text style={styles.bookButtonText}>Book Now</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.rideStats}>
              <View style={styles.statItem}>
                <Ionicons name="time-outline" size={16} color="#666" />
                <Text style={styles.statText}>{ride.arrivalTime}</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.statText}>{ride.rating}</Text>
              </View>
            </View>

            <View style={styles.priceSection}>
              {ride.originalPrice && (
                <Text style={styles.originalPrice}>{ride.originalPrice}</Text>
              )}
              <Text style={styles.currentPrice}>{ride.currentPrice}</Text>
              {ride.savings && (
                <Text style={styles.savingsText}>Save {ride.savings}</Text>
              )}
            </View>
          </View>
        ))}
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
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  placeholder: {
    width: 40,
  },
  routeCard: {
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  routeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  viewRouteButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  viewRouteText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  rideCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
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
  rideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  rideInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  appIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  appIconText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  rideDetails: {
    flex: 1,
  },
  rideTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  appName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginRight: 8,
  },
  bestPriceTag: {
    backgroundColor: '#00A651',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  bestPriceText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  serviceType: {
    fontSize: 14,
    color: '#666',
  },
  bookButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  bookButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  rideStats: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  statText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#666',
  },
  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  originalPrice: {
    fontSize: 16,
    color: '#999',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  currentPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginRight: 8,
  },
  savingsText: {
    fontSize: 14,
    color: '#00A651',
    fontWeight: '600',
  },
});

export default ResultsScreen;
