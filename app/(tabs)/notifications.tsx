import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Car, MessageCircle, DollarSign, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Clock, Settings } from 'lucide-react-native';
import Card from '@/components/Card';

interface Notification {
  id: string;
  type: 'ride_offer' | 'message' | 'payment' | 'system' | 'ride_update';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionData?: any;
}

const notifications: Notification[] = [
  {
    id: '1',
    type: 'ride_offer',
    title: 'New Driver Offer',
    message: 'Ahmed Mohamed applied to your ride request to New Cairo',
    timestamp: '5 minutes ago',
    isRead: false,
  },
  {
    id: '2',
    type: 'message',
    title: 'New Message',
    message: 'Sara Ali: "I\'m on my way to the pickup location"',
    timestamp: '15 minutes ago',
    isRead: false,
  },
  {
    id: '3',
    type: 'ride_update',
    title: 'Ride Completed',
    message: 'Your ride to Zamalek has been completed successfully',
    timestamp: '2 hours ago',
    isRead: true,
  },
  {
    id: '4',
    type: 'payment',
    title: 'Payment Processed',
    message: '45 EGP has been deducted from your wallet for the ride',
    timestamp: '2 hours ago',
    isRead: true,
  },
  {
    id: '5',
    type: 'system',
    title: 'Profile Verification',
    message: 'Your profile has been successfully verified',
    timestamp: '1 day ago',
    isRead: true,
  },
  {
    id: '6',
    type: 'ride_offer',
    title: 'Multiple Offers',
    message: '3 drivers have applied to your ride request',
    timestamp: '2 days ago',
    isRead: true,
  },
];

export default function NotificationsScreen() {
  const [notificationList, setNotificationList] = useState(notifications);
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', title: 'All' },
    { id: 'unread', title: 'Unread' },
    { id: 'ride_offer', title: 'Offers' },
    { id: 'message', title: 'Messages' },
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'ride_offer':
        return <Car size={20} color="#2563EB" />;
      case 'message':
        return <MessageCircle size={20} color="#059669" />;
      case 'payment':
        return <DollarSign size={20} color="#F59E0B" />;
      case 'ride_update':
        return <CheckCircle size={20} color="#10B981" />;
      case 'system':
        return <AlertTriangle size={20} color="#EF4444" />;
      default:
        return <Bell size={20} color="#64748B" />;
    }
  };

  const handleNotificationPress = (notification: Notification) => {
    // Mark as read
    setNotificationList(prev =>
      prev.map(n =>
        n.id === notification.id ? { ...n, isRead: true } : n
      )
    );

    // Handle navigation based on notification type
    switch (notification.type) {
      case 'ride_offer':
        // Navigate to ride details
        console.log('Navigate to ride details');
        break;
      case 'message':
        // Navigate to chat
        console.log('Navigate to chat');
        break;
      case 'payment':
        // Navigate to wallet
        console.log('Navigate to wallet');
        break;
      default:
        break;
    }
  };

  const markAllAsRead = () => {
    setNotificationList(prev =>
      prev.map(n => ({ ...n, isRead: true }))
    );
  };

  const filteredNotifications = notificationList.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.isRead;
    return notification.type === filter;
  });

  const unreadCount = notificationList.filter(n => !n.isRead).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{unreadCount}</Text>
            </View>
          )}
        </View>
        
        <View style={styles.headerActions}>
          {unreadCount > 0 && (
            <TouchableOpacity onPress={markAllAsRead} style={styles.markAllButton}>
              <Text style={styles.markAllText}>Mark all read</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.settingsButton}>
            <Settings size={20} color="#64748B" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filters.map((filterItem) => (
            <TouchableOpacity
              key={filterItem.id}
              style={[
                styles.filterButton,
                filter === filterItem.id && styles.filterButtonActive,
              ]}
              onPress={() => setFilter(filterItem.id)}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === filterItem.id && styles.filterTextActive,
                ]}
              >
                {filterItem.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Notifications List */}
      <ScrollView style={styles.notificationsList} showsVerticalScrollIndicator={false}>
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <TouchableOpacity
              key={notification.id}
              onPress={() => handleNotificationPress(notification)}
              activeOpacity={0.8}
            >
              <Card
                style={[
                  styles.notificationCard,
                  !notification.isRead && styles.unreadCard,
                ]}
              >
                <View style={styles.notificationContent}>
                  <View style={styles.notificationLeft}>
                    <View
                      style={[
                        styles.iconContainer,
                        !notification.isRead && styles.unreadIconContainer,
                      ]}
                    >
                      {getNotificationIcon(notification.type)}
                    </View>
                    
                    <View style={styles.notificationText}>
                      <Text
                        style={[
                          styles.notificationTitle,
                          !notification.isRead && styles.unreadTitle,
                        ]}
                      >
                        {notification.title}
                      </Text>
                      <Text style={styles.notificationMessage}>
                        {notification.message}
                      </Text>
                      <View style={styles.timestampContainer}>
                        <Clock size={12} color="#94A3B8" />
                        <Text style={styles.timestamp}>
                          {notification.timestamp}
                        </Text>
                      </View>
                    </View>
                  </View>
                  
                  {!notification.isRead && (
                    <View style={styles.unreadDot} />
                  )}
                </View>
              </Card>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Bell size={48} color="#CBD5E1" />
            <Text style={styles.emptyStateTitle}>No Notifications</Text>
            <Text style={styles.emptyStateText}>
              {filter === 'unread' 
                ? 'All caught up! No unread notifications.'
                : 'You don\'t have any notifications yet.'}
            </Text>
          </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins-SemiBold',
    color: '#1E293B',
  },
  unreadBadge: {
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  unreadText: {
    fontSize: 10,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  markAllButton: {
    marginRight: 16,
  },
  markAllText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
  },
  settingsButton: {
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
  filtersContainer: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterButtonActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  filterText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#64748B',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  notificationsList: {
    flex: 1,
    paddingHorizontal: 24,
  },
  notificationCard: {
    marginBottom: 12,
  },
  unreadCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },
  notificationContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  notificationLeft: {
    flexDirection: 'row',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  unreadIconContainer: {
    backgroundColor: '#EBF4FF',
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 4,
  },
  unreadTitle: {
    color: '#0F172A',
  },
  notificationMessage: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 8,
  },
  timestampContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timestamp: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    marginLeft: 4,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563EB',
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#64748B',
    marginTop: 16,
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