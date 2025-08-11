import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { 
  MapPin, 
  Plus, 
  Clock, 
  Star,
  Navigation,
  Bell,
  Menu,
  Car,
  Package
} from 'lucide-react-native';
import MapView, { Marker } from 'react-native-maps';

const { width, height } = Dimensions.get('window');

const quickActions = [
  {
    id: 1,
    title: 'Request Ride',
    subtitle: 'Book a passenger ride',
    icon: Car,
    color: '#2563EB',
    gradient: ['#2563EB', '#3B82F6'],
    route: '/create-ride',
  },
  {
    id: 2,
    title: 'Send Package',
    subtitle: 'Cargo delivery service',
    icon: Package,
    color: '#059669',
    gradient: ['#059669', '#10B981'],
    route: '/create-ride',
  },
];

const recentRides = [
  {
    id: 1,
    from: 'Downtown Cairo',
    to: 'New Cairo',
    date: '2 hours ago',
    status: 'completed',
    rating: 4.8,
    price: '45 EGP',
  },
  {
    id: 2,
    from: 'Maadi',
    to: 'Zamalek',
    date: 'Yesterday',
    status: 'completed',
    rating: 5.0,
    price: '35 EGP',
  },
];

export default function HomeScreen() {
  const [currentLocation, setCurrentLocation] = useState({
    latitude: 30.0444,
    longitude: 31.2357,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  const handleQuickAction = (action: typeof quickActions[0]) => {
    router.push(action.route as any);
  };

  const handleRidePress = (rideId: number) => {
    router.push(`/ride-detail/${rideId}` as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.menuButton}>
            <Menu size={24} color="#1E293B" />
          </TouchableOpacity>
          
          <View style={styles.locationContainer}>
            <Text style={styles.locationLabel}>Current Location</Text>
            <Text style={styles.locationText}>Downtown Cairo</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => router.push('/notifications' as any)}
          >
            <Bell size={24} color="#1E293B" />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Map Section */}
        <View style={styles.mapContainer}>
          {Platform.OS === 'web' ? (
            <View style={styles.mapPlaceholder}>
              <MapPin size={40} color="#64748B" />
              <Text style={styles.mapPlaceholderText}>Map View</Text>
            </View>
          ) : (
            <MapView
              style={styles.map}
              region={currentLocation}
              showsUserLocation={true}
              showsMyLocationButton={false}
            >
              <Marker
                coordinate={currentLocation}
                title="Your Location"
                description="You are here"
              />
            </MapView>
          )}
          
          <TouchableOpacity style={styles.centerLocationButton}>
            <Navigation size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.quickActionCard}
                onPress={() => handleQuickAction(action)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={action.gradient}
                  style={styles.quickActionGradient}
                >
                  <action.icon size={24} color="#FFFFFF" />
                  <Text style={styles.quickActionTitle}>{action.title}</Text>
                  <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Rides */}
        <View style={styles.recentRidesContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Rides</Text>
            <TouchableOpacity onPress={() => router.push('/rides' as any)}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {recentRides.map((ride) => (
            <TouchableOpacity
              key={ride.id}
              style={styles.rideCard}
              onPress={() => handleRidePress(ride.id)}
              activeOpacity={0.8}
            >
              <View style={styles.rideInfo}>
                <View style={styles.rideRoute}>
                  <Text style={styles.rideLocation}>{ride.from}</Text>
                  <View style={styles.routeIndicator}>
                    <View style={styles.routeDot} />
                    <View style={styles.routeLine} />
                    <View style={styles.routeDot} />
                  </View>
                  <Text style={styles.rideLocation}>{ride.to}</Text>
                </View>
                
                <View style={styles.rideDetails}>
                  <View style={styles.rideDetailRow}>
                    <Clock size={14} color="#64748B" />
                    <Text style={styles.rideDetailText}>{ride.date}</Text>
                  </View>
                  <View style={styles.rideDetailRow}>
                    <Star size={14} color="#F59E0B" />
                    <Text style={styles.rideDetailText}>{ride.rating}</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.ridePrice}>
                <Text style={styles.ridePriceText}>{ride.price}</Text>
                <View style={[styles.rideStatus, { backgroundColor: '#10B981' }]}>
                  <Text style={styles.rideStatusText}>Completed</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationContainer: {
    flex: 1,
    alignItems: 'center',
  },
  locationLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
  },
  locationText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
  },
  notificationButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  mapContainer: {
    height: 200,
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholderText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#64748B',
    marginTop: 8,
  },
  centerLocationButton: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  quickActionsContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: '#1E293B',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    flex: 1,
    marginHorizontal: 6,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  quickActionGradient: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  quickActionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
    marginTop: 12,
    marginBottom: 4,
  },
  quickActionSubtitle: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  recentRidesContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
  },
  rideCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  rideInfo: {
    flex: 1,
  },
  rideRoute: {
    marginBottom: 12,
  },
  rideLocation: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1E293B',
    marginBottom: 4,
  },
  routeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  routeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2563EB',
  },
  routeLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#CBD5E1',
    marginHorizontal: 8,
  },
  rideDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rideDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rideDetailText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    marginLeft: 4,
  },
  ridePrice: {
    alignItems: 'flex-end',
  },
  ridePriceText: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  rideStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  rideStatusText: {
    fontSize: 10,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
  },
});