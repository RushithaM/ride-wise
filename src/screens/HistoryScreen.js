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

const HistoryScreen = ({ navigation }) => {
  // Mock data for ride history
  const rideHistory = [
    {
      id: 1,
      date: 'Today',
      time: '2:30 PM',
      from: 'Koramangala',
      to: 'Indiranagar',
      distance: '2.1 km',
      duration: '8 min',
      bestPrice: '₹45',
      bestApp: 'Rapido',
      apps: ['Rapido', 'Ola', 'Uber'],
      prices: {
        Rapido: '₹45',
        Ola: '₹52',
        Uber: '₹65',
      },
    },
    {
      id: 2,
      date: 'Yesterday',
      time: '10:15 AM',
      from: 'HSR Layout',
      to: 'Electronic City',
      distance: '15.2 km',
      duration: '25 min',
      bestPrice: '₹180',
      bestApp: 'Ola',
      apps: ['Ola', 'Uber', 'Rapido'],
      prices: {
        Ola: '₹180',
        Uber: '₹195',
        Rapido: '₹220',
      },
    },
    {
      id: 3,
      date: 'Dec 15, 2024',
      time: '7:45 PM',
      from: 'Marathahalli',
      to: 'Whitefield',
      distance: '8.5 km',
      duration: '18 min',
      bestPrice: '₹120',
      bestApp: 'Uber',
      apps: ['Uber', 'Ola', 'Rapido'],
      prices: {
        Uber: '₹120',
        Ola: '₹135',
        Rapido: '₹150',
      },
    },
  ];

  const handleRebook = (ride) => {
    Alert.alert(
      'Rebook Ride',
      `Rebook your ride from ${ride.from} to ${ride.to}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Rebook', 
          onPress: () => {
            navigation.navigate('Home');
            // In a real app, you would pre-fill the locations
          }
        },
      ]
    );
  };

  const handleViewDetails = (ride) => {
    Alert.alert('View Details', 'Detailed comparison would be shown here');
  };

  const getAppColor = (appName) => {
    const colors = {
      'Uber': '#000000',
      'Ola': '#00A651',
      'Rapido': '#FFD700',
      'Namma Yatri': '#4A90E2',
    };
    return colors[appName] || '#666';
  };

  const getAppIcon = (appName) => {
    const icons = {
      'Uber': 'U',
      'Ola': 'O',
      'Rapido': 'R',
      'Namma Yatri': 'N',
    };
    return icons[appName] || '?';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Ride History</Text>
          <Text style={styles.subtitle}>Your past comparisons and bookings</Text>
        </View>

        {/* History List */}
        {rideHistory.map((ride) => (
          <View key={ride.id} style={styles.historyCard}>
            {/* Header */}
            <View style={styles.cardHeader}>
              <View style={styles.dateTime}>
                <Text style={styles.date}>{ride.date}</Text>
                <Text style={styles.time}>{ride.time}</Text>
              </View>
              <TouchableOpacity
                style={styles.viewDetailsButton}
                onPress={() => handleViewDetails(ride)}
              >
                <Ionicons name="information-circle-outline" size={20} color="#4A90E2" />
              </TouchableOpacity>
            </View>

            {/* Route Info */}
            <View style={styles.routeInfo}>
              <View style={styles.locationRow}>
                <Ionicons name="location" size={16} color="#00A651" />
                <Text style={styles.locationText}>{ride.from}</Text>
              </View>
              <View style={styles.locationRow}>
                <Ionicons name="navigate" size={16} color="#FF4444" />
                <Text style={styles.locationText}>{ride.to}</Text>
              </View>
              <View style={styles.routeStats}>
                <Text style={styles.routeStat}>{ride.distance}</Text>
                <Text style={styles.routeStat}>•</Text>
                <Text style={styles.routeStat}>{ride.duration}</Text>
              </View>
            </View>

            {/* Price Comparison */}
            <View style={styles.priceComparison}>
              <Text style={styles.comparisonTitle}>Price Comparison</Text>
              <View style={styles.appPrices}>
                {ride.apps.map((app) => (
                  <View key={app} style={styles.appPrice}>
                    <View style={[styles.appIcon, { backgroundColor: getAppColor(app) }]}>
                      <Text style={styles.appIconText}>{getAppIcon(app)}</Text>
                    </View>
                    <Text style={styles.appName}>{app}</Text>
                    <Text style={[
                      styles.price,
                      app === ride.bestApp && styles.bestPrice
                    ]}>
                      {ride.prices[app]}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Best Deal */}
            <View style={styles.bestDeal}>
              <View style={styles.bestDealInfo}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.bestDealText}>
                  Best deal: {ride.bestApp} at {ride.bestPrice}
                </Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.rebookButton}
                onPress={() => handleRebook(ride)}
              >
                <LinearGradient
                  colors={['#4A90E2', '#50C878']}
                  style={styles.gradientButton}
                >
                  <Ionicons name="refresh" size={16} color="white" />
                  <Text style={styles.rebookText}>Rebook</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Empty State (if no history) */}
        {rideHistory.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="time-outline" size={64} color="#CCC" />
            <Text style={styles.emptyTitle}>No ride history yet</Text>
            <Text style={styles.emptySubtitle}>
              Your ride comparisons will appear here
            </Text>
            <TouchableOpacity
              style={styles.startComparingButton}
              onPress={() => navigation.navigate('Home')}
            >
              <LinearGradient
                colors={['#4A90E2', '#50C878']}
                style={styles.gradientButton}
              >
                <Text style={styles.startComparingText}>Start Comparing</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}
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
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  historyCard: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  dateTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginRight: 8,
  },
  time: {
    fontSize: 14,
    color: '#666',
  },
  viewDetailsButton: {
    padding: 4,
  },
  routeInfo: {
    marginBottom: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  routeStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  routeStat: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  priceComparison: {
    marginBottom: 16,
  },
  comparisonTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  appPrices: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  appPrice: {
    alignItems: 'center',
    flex: 1,
  },
  appIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  appIconText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  appName: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  bestPrice: {
    color: '#00A651',
    fontWeight: 'bold',
  },
  bestDeal: {
    backgroundColor: '#F0F8FF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  bestDealInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bestDealText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  actionButtons: {
    alignItems: 'center',
  },
  rebookButton: {
    width: '100%',
  },
  gradientButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  rebookText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  startComparingButton: {
    width: '100%',
  },
  startComparingText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HistoryScreen;
