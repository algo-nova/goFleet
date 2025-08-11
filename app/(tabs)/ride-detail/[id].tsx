import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Users, 
  Star,
  Phone,
  MessageCircle,
  Car,
  Shield,
  DollarSign
} from 'lucide-react-native';
import Avatar from '@/components/Avatar';
import Button from '@/components/Button';
import Card from '@/components/Card';

export default function RideDetailScreen() {
  const { id } = useLocalSearchParams();
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);

  // Mock data - in real app, fetch based on ID
  const rideData = {
    id: '1',
    from: 'Downtown Cairo',
    to: 'New Cairo',
    date: '2024-01-15',
    time: '09:30 AM',
    status: 'pending',
    passengers: 2,
    distance: '25 km',
    estimatedPrice: '50 EGP',
    notes: 'Please be on time. I have an important meeting.',
  };

  const driverOffers = [
    {
      id: '1',
      driverName: 'Ahmed Mohamed',
      rating: 4.8,
      totalRides: 245,
      price: '45 EGP',
      estimatedTime: '15 mins',
      carModel: 'Toyota Camry 2020',
      carColor: 'White',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
      verified: true,
    },
    {
      id: '2',
      driverName: 'Sara Ali',
      rating: 4.9,
      totalRides: 189,
      price: '48 EGP',
      estimatedTime: '12 mins',
      carModel: 'Honda Civic 2019',
      carColor: 'Blue',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      verified: true,
    },
    {
      id: '3',
      driverName: 'Mohamed Hassan',
      rating: 4.7,
      totalRides: 156,
      price: '52 EGP',
      estimatedTime: '18 mins',
      carModel: 'Nissan Altima 2021',
      carColor: 'Black',
      avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
      verified: false,
    },
  ];

  const handleAcceptOffer = (offerId: string) => {
    Alert.alert(
      'Accept Offer',
      'Are you sure you want to accept this driver\'s offer?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Accept',
          onPress: () => {
            Alert.alert('Success', 'Offer accepted! The driver has been notified.');
            router.back();
          },
        },
      ]
    );
  };

  const handleContactDriver = (driverId: string, type: 'call' | 'message') => {
    if (type === 'call') {
      Alert.alert('Call Driver', 'This would initiate a phone call to the driver.');
    } else {
      router.push(`/(tabs)/chat/${driverId}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.title}>Ride Details</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Ride Information */}
        <Card style={styles.rideCard}>
          <View style={styles.routeContainer}>
            <View style={styles.routePoint}>
              <View style={styles.startDot} />
              <View style={styles.routeInfo}>
                <Text style={styles.routeLabel}>Pickup</Text>
                <Text style={styles.routeLocation}>{rideData.from}</Text>
              </View>
            </View>
            
            <View style={styles.routeLine} />
            
            <View style={styles.routePoint}>
              <MapPin size={12} color="#EF4444" />
              <View style={styles.routeInfo}>
                <Text style={styles.routeLabel}>Destination</Text>
                <Text style={styles.routeLocation}>{rideData.to}</Text>
              </View>
            </View>
          </View>

          <View style={styles.rideDetails}>
            <View style={styles.detailRow}>
              <Clock size={16} color="#64748B" />
              <Text style={styles.detailText}>
                {rideData.date} at {rideData.time}
              </Text>
            </View>
            
            <View style={styles.detailRow}>
              <Users size={16} color="#64748B" />
              <Text style={styles.detailText}>
                {rideData.passengers} passengers • {rideData.distance}
              </Text>
            </View>
            
            <View style={styles.detailRow}>
              <DollarSign size={16} color="#64748B" />
              <Text style={styles.detailText}>
                Estimated: {rideData.estimatedPrice}
              </Text>
            </View>
          </View>

          {rideData.notes && (
            <View style={styles.notesContainer}>
              <Text style={styles.notesLabel}>Notes:</Text>
              <Text style={styles.notesText}>{rideData.notes}</Text>
            </View>
          )}
        </Card>

        {/* Driver Offers */}
        <View style={styles.offersSection}>
          <Text style={styles.sectionTitle}>
            Driver Offers ({driverOffers.length})
          </Text>
          
          {driverOffers.map((offer) => (
            <Card key={offer.id} style={styles.offerCard}>
              <View style={styles.offerHeader}>
                <View style={styles.driverInfo}>
                  <Avatar
                    size={50}
                    name={offer.driverName}
                    imageUri={offer.avatar}
                  />
                  <View style={styles.driverDetails}>
                    <View style={styles.driverNameRow}>
                      <Text style={styles.driverName}>{offer.driverName}</Text>
                      {offer.verified && (
                        <Shield size={14} color="#10B981" />
                      )}
                    </View>
                    <View style={styles.ratingRow}>
                      <Star size={12} color="#F59E0B" fill="#F59E0B" />
                      <Text style={styles.rating}>{offer.rating}</Text>
                      <Text style={styles.totalRides}>({offer.totalRides} rides)</Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.offerPrice}>
                  <Text style={styles.priceAmount}>{offer.price}</Text>
                  <Text style={styles.estimatedTime}>{offer.estimatedTime}</Text>
                </View>
              </View>

              <View style={styles.carInfo}>
                <Car size={16} color="#64748B" />
                <Text style={styles.carDetails}>
                  {offer.carModel} • {offer.carColor}
                </Text>
              </View>

              <View style={styles.offerActions}>
                <TouchableOpacity
                  style={styles.contactButton}
                  onPress={() => handleContactDriver(offer.id, 'call')}
                >
                  <Phone size={16} color="#64748B" />
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={styles.contactButton}
                  onPress={() => handleContactDriver(offer.id, 'message')}
                >
                  <MessageCircle size={16} color="#64748B" />
                </TouchableOpacity>
                
                <Button
                  title="Accept Offer"
                  onPress={() => handleAcceptOffer(offer.id)}
                  size="small"
                  style={styles.acceptButton}
                />
              </View>
            </Card>
          ))}
        </View>

        {driverOffers.length === 0 && (
          <Card style={styles.emptyState}>
            <Text style={styles.emptyStateTitle}>No Offers Yet</Text>
            <Text style={styles.emptyStateText}>
              Drivers will start applying to your ride request soon. 
              You'll be notified when new offers arrive.
            </Text>
          </Card>
        )}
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
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: '#1E293B',
  },
  rideCard: {
    margin: 24,
    marginBottom: 16,
  },
  routeContainer: {
    marginBottom: 16,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  startDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    marginRight: 12,
  },
  routeLine: {
    width: 2,
    height: 24,
    backgroundColor: '#E2E8F0',
    marginLeft: 6,
    marginVertical: 8,
  },
  routeInfo: {
    flex: 1,
  },
  routeLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#64748B',
    marginBottom: 2,
  },
  routeLocation: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
  },
  rideDetails: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    marginLeft: 8,
  },
  notesContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  notesLabel: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    lineHeight: 20,
  },
  offersSection: {
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#1E293B',
    marginBottom: 16,
  },
  offerCard: {
    marginBottom: 16,
  },
  offerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  driverDetails: {
    marginLeft: 12,
    flex: 1,
  },
  driverNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  driverName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginRight: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1E293B',
    marginLeft: 4,
    marginRight: 4,
  },
  totalRides: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
  },
  offerPrice: {
    alignItems: 'flex-end',
  },
  priceAmount: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#1E293B',
  },
  estimatedTime: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
  },
  carInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  carDetails: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    marginLeft: 8,
  },
  offerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contactButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  acceptButton: {
    flex: 1,
    marginLeft: 16,
  },
  emptyState: {
    margin: 24,
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#64748B',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
});