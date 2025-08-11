import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Settings, CreditCard, Shield, CircleHelp as HelpCircle, LogOut, ChevronRight, CreditCard as Edit, Star, MapPin, Phone } from 'lucide-react-native';
import Avatar from '@/components/Avatar';
import Card from '@/components/Card';

const profileStats = [
  { id: 1, label: 'Total Rides', value: '24', color: '#2563EB' },
  { id: 2, label: 'Rating', value: '4.8', color: '#F59E0B' },
  { id: 3, label: 'Saved', value: '₹450', color: '#10B981' },
];

const menuItems = [
  {
    id: 1,
    title: 'Edit Profile',
    subtitle: 'Update your personal information',
    icon: User,
    color: '#2563EB',
  },
  {
    id: 2,
    title: 'Payment Methods',
    subtitle: 'Manage cards and payment options',
    icon: CreditCard,
    color: '#059669',
  },
  {
    id: 3,
    title: 'Ride History',
    subtitle: 'View all your previous trips',
    icon: MapPin,
    color: '#7C3AED',
  },
  {
    id: 4,
    title: 'Safety',
    subtitle: 'Emergency contacts and settings',
    icon: Shield,
    color: '#EF4444',
  },
  {
    id: 5,
    title: 'Settings',
    subtitle: 'App preferences and notifications',
    icon: Settings,
    color: '#64748B',
  },
  {
    id: 6,
    title: 'Help & Support',
    subtitle: 'Get help and contact support',
    icon: HelpCircle,
    color: '#F59E0B',
  },
];

export default function ProfileScreen() {
  const userData = {
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
    memberSince: 'January 2023',
  };

  const handleMenuPress = (itemId: number) => {
    console.log('Menu item pressed:', itemId);
  };

  const handleLogout = () => {
    console.log('Logout pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <LinearGradient
          colors={['#2563EB', '#3B82F6']}
          style={styles.profileHeader}
        >
          <View style={styles.profileInfo}>
            <Avatar
              size={80}
              name={userData.name}
              imageUri={userData.avatar}
            />
            <View style={styles.profileText}>
              <Text style={styles.profileName}>{userData.name}</Text>
              <Text style={styles.profileEmail}>{userData.email}</Text>
              <Text style={styles.memberSince}>
                Member since {userData.memberSince}
              </Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Edit size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsContainer}>
          {profileStats.map((stat) => (
            <View key={stat.id} style={styles.statCard}>
              <Text style={[styles.statValue, { color: stat.color }]}>
                {stat.value}
              </Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Contact Info */}
        <Card style={styles.contactCard}>
          <View style={styles.contactItem}>
            <Phone size={16} color="#64748B" />
            <Text style={styles.contactText}>{userData.phone}</Text>
          </View>
          <View style={styles.contactItem}>
            <Star size={16} color="#F59E0B" />
            <Text style={styles.contactText}>Verified Profile</Text>
          </View>
        </Card>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => handleMenuPress(item.id)}
              activeOpacity={0.8}
            >
              <Card style={styles.menuCard} padding={16}>
                <View style={styles.menuContent}>
                  <View style={styles.menuLeft}>
                    <View
                      style={[
                        styles.menuIcon,
                        { backgroundColor: `${item.color}15` },
                      ]}
                    >
                      <item.icon size={20} color={item.color} />
                    </View>
                    <View style={styles.menuText}>
                      <Text style={styles.menuTitle}>{item.title}</Text>
                      <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                    </View>
                  </View>
                  <ChevronRight size={16} color="#94A3B8" />
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Card style={styles.logoutCard} padding={16}>
            <View style={styles.logoutContent}>
              <View style={styles.logoutIcon}>
                <LogOut size={20} color="#EF4444" />
              </View>
              <Text style={styles.logoutText}>Sign Out</Text>
            </View>
          </Card>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>GoFleet v1.0.0</Text>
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
  profileHeader: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    marginBottom: -20,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileText: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 22,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 2,
  },
  memberSince: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#64748B',
    textAlign: 'center',
  },
  contactCard: {
    marginHorizontal: 24,
    marginBottom: 24,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  contactText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1E293B',
    marginLeft: 12,
  },
  menuContainer: {
    paddingHorizontal: 24,
  },
  menuItem: {
    marginBottom: 12,
  },
  menuCard: {},
  menuContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
  },
  logoutButton: {
    paddingHorizontal: 24,
    marginTop: 16,
    marginBottom: 32,
  },
  logoutCard: {},
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FEF2F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  logoutText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#EF4444',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 20 : 24,
  },
  footerText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
  },
});