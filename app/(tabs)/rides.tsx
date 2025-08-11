import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Search, 
  Filter, 
  Clock, 
  MapPin, 
  Star,
  ChevronRight
} from 'lucide-react-native';
import Card from '@/components/Card';
import Input from '@/components/Input';

const rides = [
  {
    id: 1,
    from: 'Downtown Cairo',
    to: 'New Cairo',
    date: '2024-01-15',
    time: '09:30 AM',
    status: 'pending',
    offers: 3,
    price: '45-60 EGP',
    distance: '25 km',
    passengers: 2,
  },
  {
    id: 2,
    from: 'Maadi',
    to: 'Zamalek',
    date: '2024-01-14',
    time: '02:15 PM',
    status: 'matched',
    driver: 'Ahmed Mohamed',
    rating: 4.8,
    price: '35 EGP',
    distance: '18 km',
    passengers: 1,
  },
  {
    id: 3,
    from: 'Heliopolis',
    to: '6th October',
    date: '2024-01-13',
    time: '06:45 PM',
    status: 'completed',
    driver: 'Sara Ali',
    rating: 5.0,
    price: '55 EGP',
    distance: '32 km',
    passengers: 3,
  },
];

export default function RidesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', title: 'All Rides' },
    { id: 'pending', title: 'Pending' },
    { id: 'active', title: 'Active' },
    { id: 'completed', title: 'Completed' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return '#F59E0B';
      case 'matched':
        return '#2563EB';
      case 'completed':
        return '#10B981';
      default:
        return '#64748B';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Waiting for Drivers';
      case 'matched':
        return 'Driver Assigned';
      case 'completed':
        return 'Trip Completed';
      default:
        return status;
    }
  };

  const filteredRides = rides.filter(ride => 
    activeTab === 'all' || ride.status === activeTab
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Rides</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Input
          placeholder="Search rides..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon={<Search size={20} color="#64748B" />}
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tab,
                activeTab === tab.id && styles.activeTab,
              ]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab.id && styles.activeTabText,
                ]}
              >
                {tab.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Rides List */}
      <ScrollView style={styles.ridesContainer} showsVerticalScrollIndicator={false}>
        {filteredRides.map((ride) => (
          <TouchableOpacity key={ride.id} activeOpacity={0.8}>
            <Card style={styles.rideCard}>
              <View style={styles.rideHeader}>
                <View style={styles.rideRoute}>
                  <View style={styles.routePoint}>
                    <View style={styles.startDot} />
                    <Text style={styles.locationText}>{ride.from}</Text>
                  </View>
                  <View style={styles.routeLine} />
                  <View style={styles.routePoint}>
                    <MapPin size={12} color="#2563EB" />
                    <Text style={styles.locationText}>{ride.to}</Text>
                  </View>
                </View>
                
                <View style={styles.rideStatus}>
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: getStatusColor(ride.status) },
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {getStatusText(ride.status)}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.rideDetails}>
                <View style={styles.rideDetailRow}>
                  <Clock size={14} color="#64748B" />
                  <Text style={styles.rideDetailText}>
                    {ride.date} at {ride.time}
                  </Text>
                </View>
                
                <View style={styles.rideDetailRow}>
                  <Text style={styles.rideDetailText}>
                    {ride.distance} • {ride.passengers} passenger(s)
                  </Text>
                </View>

                {ride.status === 'pending' && (
                  <View style={styles.rideDetailRow}>
                    <Text style={styles.offersText}>
                      {ride.offers} driver offers
                    </Text>
                  </View>
                )}

                {ride.driver && (
                  <View style={styles.driverInfo}>
                    <Text style={styles.driverName}>Driver: {ride.driver}</Text>
                    <View style={styles.ratingContainer}>
                      <Star size={12} color="#F59E0B" fill="#F59E0B" />
                      <Text style={styles.ratingText}>{ride.rating}</Text>
                    </View>
                  </View>
                )}
              </View>

              <View style={styles.rideFooter}>
                <Text style={styles.priceText}>{ride.price}</Text>
                <ChevronRight size={16} color="#64748B" />
              </View>
            </Card>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins-SemiBold',
    color: '#1E293B',
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchContainer: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  tabsContainer: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  activeTab: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#64748B',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  ridesContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  rideCard: {
    marginBottom: 16,
  },
  rideHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  rideRoute: {
    flex: 1,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  startDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    marginRight: 8,
  },
  routeLine: {
    width: 2,
    height: 20,
    backgroundColor: '#E2E8F0',
    marginLeft: 4,
    marginVertical: 4,
  },
  locationText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1E293B',
  },
  rideStatus: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
  },
  rideDetails: {
    marginBottom: 16,
  },
  rideDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  rideDetailText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    marginLeft: 4,
  },
  offersText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
  },
  driverInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  driverName: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1E293B',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#64748B',
    marginLeft: 4,
  },
  rideFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceText: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#1E293B',
  },
});