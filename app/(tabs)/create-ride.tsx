import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  Package, 
  Calendar,
  Clock,
  DollarSign,
  Navigation
} from 'lucide-react-native';
import MapView, { Marker } from 'react-native-maps';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Card from '@/components/Card';

const rideTypes = [
  {
    id: 'passenger',
    title: 'Passenger Ride',
    description: 'Book a ride for people',
    icon: Users,
    color: '#2563EB',
  },
  {
    id: 'cargo',
    title: 'Cargo Delivery',
    description: 'Send packages and goods',
    icon: Package,
    color: '#059669',
  },
];

export default function CreateRideScreen() {
  const [selectedType, setSelectedType] = useState('passenger');
  const [formData, setFormData] = useState({
    pickupLocation: '',
    destination: '',
    passengers: '1',
    cargoType: '',
    cargoWeight: '',
    date: '',
    time: '',
    pricePerKm: '2',
    notes: '',
  });
  const [mapRegion, setMapRegion] = useState({
    latitude: 30.0444,
    longitude: 31.2357,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });
  const [loading, setLoading] = useState(false);

  const handleCreateRide = async () => {
    if (!formData.pickupLocation || !formData.destination) {
      Alert.alert('Error', 'Please enter pickup and destination locations');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Ride Created!',
        'Your ride request has been posted. Drivers will start applying soon.',
        [
          {
            text: 'View My Rides',
            onPress: () => router.push('/(tabs)/rides'),
          },
        ]
      );
    }, 1500);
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
        <Text style={styles.title}>Create Ride Request</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Ride Type Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Ride Type</Text>
          <View style={styles.typeContainer}>
            {rideTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.typeCard,
                  selectedType === type.id && styles.typeCardSelected,
                ]}
                onPress={() => setSelectedType(type.id)}
              >
                <type.icon 
                  size={24} 
                  color={selectedType === type.id ? '#FFFFFF' : type.color} 
                />
                <Text
                  style={[
                    styles.typeTitle,
                    selectedType === type.id && styles.typeTitleSelected,
                  ]}
                >
                  {type.title}
                </Text>
                <Text
                  style={[
                    styles.typeDescription,
                    selectedType === type.id && styles.typeDescriptionSelected,
                  ]}
                >
                  {type.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Map Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Route</Text>
          <View style={styles.mapContainer}>
            {Platform.OS === 'web' ? (
              <View style={styles.mapPlaceholder}>
                <Navigation size={40} color="#64748B" />
                <Text style={styles.mapPlaceholderText}>Interactive Map</Text>
              </View>
            ) : (
              <MapView
                style={styles.map}
                region={mapRegion}
                showsUserLocation={true}
              >
                <Marker
                  coordinate={mapRegion}
                  title="Your Location"
                />
              </MapView>
            )}
          </View>
        </View>

        {/* Location Inputs */}
        <View style={styles.section}>
          <Input
            label="Pickup Location"
            placeholder="Enter pickup address"
            value={formData.pickupLocation}
            onChangeText={(text) => setFormData({...formData, pickupLocation: text})}
            leftIcon={<MapPin size={20} color="#10B981" />}
          />

          <Input
            label="Destination"
            placeholder="Enter destination address"
            value={formData.destination}
            onChangeText={(text) => setFormData({...formData, destination: text})}
            leftIcon={<MapPin size={20} color="#EF4444" />}
          />
        </View>

        {/* Ride Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ride Details</Text>
          
          {selectedType === 'passenger' ? (
            <Input
              label="Number of Passengers"
              placeholder="How many passengers?"
              value={formData.passengers}
              onChangeText={(text) => setFormData({...formData, passengers: text})}
              keyboardType="numeric"
              leftIcon={<Users size={20} color="#64748B" />}
            />
          ) : (
            <>
              <Input
                label="Cargo Type"
                placeholder="What are you sending?"
                value={formData.cargoType}
                onChangeText={(text) => setFormData({...formData, cargoType: text})}
                leftIcon={<Package size={20} color="#64748B" />}
              />
              <Input
                label="Estimated Weight (kg)"
                placeholder="Approximate weight"
                value={formData.cargoWeight}
                onChangeText={(text) => setFormData({...formData, cargoWeight: text})}
                keyboardType="numeric"
              />
            </>
          )}

          <View style={styles.dateTimeRow}>
            <View style={styles.dateTimeInput}>
              <Input
                label="Date"
                placeholder="Select date"
                value={formData.date}
                onChangeText={(text) => setFormData({...formData, date: text})}
                leftIcon={<Calendar size={20} color="#64748B" />}
              />
            </View>
            <View style={styles.dateTimeInput}>
              <Input
                label="Time"
                placeholder="Select time"
                value={formData.time}
                onChangeText={(text) => setFormData({...formData, time: text})}
                leftIcon={<Clock size={20} color="#64748B" />}
              />
            </View>
          </View>

          <Input
            label="Price per KM (EGP)"
            placeholder="Suggested price per kilometer"
            value={formData.pricePerKm}
            onChangeText={(text) => setFormData({...formData, pricePerKm: text})}
            keyboardType="numeric"
            leftIcon={<DollarSign size={20} color="#64748B" />}
          />

          <Input
            label="Additional Notes (Optional)"
            placeholder="Any special instructions?"
            value={formData.notes}
            onChangeText={(text) => setFormData({...formData, notes: text})}
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Estimated Cost */}
        <Card style={styles.costCard}>
          <View style={styles.costHeader}>
            <Text style={styles.costTitle}>Estimated Cost</Text>
            <Text style={styles.costAmount}>25 km × {formData.pricePerKm} EGP = {25 * parseFloat(formData.pricePerKm || '2')} EGP</Text>
          </View>
          <Text style={styles.costNote}>
            Final price will be negotiated with drivers
          </Text>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title={loading ? 'Creating Ride...' : 'Post Ride Request'}
            onPress={handleCreateRide}
            disabled={loading}
            size="large"
          />
        </View>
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
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#1E293B',
    marginBottom: 16,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  typeCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  typeCardSelected: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  typeTitle: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginTop: 8,
    marginBottom: 4,
    textAlign: 'center',
  },
  typeTitleSelected: {
    color: '#FFFFFF',
  },
  typeDescription: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    textAlign: 'center',
  },
  typeDescriptionSelected: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  mapContainer: {
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F1F5F9',
  },
  map: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholderText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#64748B',
    marginTop: 8,
  },
  dateTimeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dateTimeInput: {
    flex: 1,
  },
  costCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: '#F0F9FF',
    borderColor: '#BAE6FD',
  },
  costHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  costTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#0369A1',
  },
  costAmount: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#0369A1',
  },
  costNote: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#0284C7',
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
});