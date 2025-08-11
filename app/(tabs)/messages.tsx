import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Phone, Video, MoveVertical as MoreVertical } from 'lucide-react-native';
import Card from '@/components/Card';
import Avatar from '@/components/Avatar';
import Input from '@/components/Input';

const conversations = [
  {
    id: 1,
    name: 'Ahmed Mohamed',
    role: 'Driver',
    lastMessage: 'I\'m on my way to the pickup location',
    timestamp: '10:30 AM',
    unread: 2,
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
    online: true,
    rideId: 'R001',
  },
  {
    id: 2,
    name: 'Sara Ali',
    role: 'Driver',
    lastMessage: 'Thank you for the ride! Have a great day',
    timestamp: 'Yesterday',
    unread: 0,
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
    online: false,
    rideId: 'R002',
  },
  {
    id: 3,
    name: 'Mohamed Hassan',
    role: 'Driver',
    lastMessage: 'Running 5 minutes late due to traffic',
    timestamp: '2 days ago',
    unread: 0,
    avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
    online: false,
    rideId: 'R003',
  },
  {
    id: 4,
    name: 'Fatima Omar',
    role: 'Driver',
    lastMessage: 'Arrived at pickup location',
    timestamp: '1 week ago',
    unread: 0,
    avatar: 'https://images.pexels.com/photos/1264920/pexels-photo-1264920.jpeg',
    online: true,
    rideId: 'R004',
  },
];

export default function MessagesScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = conversations.filter(conversation =>
    conversation.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleConversationPress = (conversationId: number) => {
    // Navigate to chat screen
    console.log('Open conversation:', conversationId);
  };

  const formatTimestamp = (timestamp: string) => {
    return timestamp;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
        <TouchableOpacity style={styles.moreButton}>
          <MoreVertical size={20} color="#64748B" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Input
          placeholder="Search conversations..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon={<Search size={20} color="#64748B" />}
        />
      </View>

      {/* Conversations List */}
      <ScrollView style={styles.conversationsContainer} showsVerticalScrollIndicator={false}>
        {filteredConversations.map((conversation) => (
          <TouchableOpacity
            key={conversation.id}
            onPress={() => handleConversationPress(conversation.id)}
            activeOpacity={0.8}
          >
            <Card style={styles.conversationCard} padding={16}>
              <View style={styles.conversationContent}>
                <View style={styles.avatarContainer}>
                  <Avatar
                    size={50}
                    name={conversation.name}
                    imageUri={conversation.avatar}
                  />
                  {conversation.online && <View style={styles.onlineIndicator} />}
                </View>

                <View style={styles.conversationInfo}>
                  <View style={styles.conversationHeader}>
                    <Text style={styles.contactName}>{conversation.name}</Text>
                    <View style={styles.timestampContainer}>
                      <Text style={styles.timestamp}>
                        {formatTimestamp(conversation.timestamp)}
                      </Text>
                      {conversation.unread > 0 && (
                        <View style={styles.unreadBadge}>
                          <Text style={styles.unreadText}>
                            {conversation.unread}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>

                  <View style={styles.conversationBody}>
                    <View style={styles.messagePreview}>
                      <Text style={styles.roleText}>{conversation.role}</Text>
                      <Text style={styles.lastMessage} numberOfLines={1}>
                        {conversation.lastMessage}
                      </Text>
                    </View>
                    
                    <View style={styles.actionButtons}>
                      <TouchableOpacity style={styles.actionButton}>
                        <Phone size={16} color="#64748B" />
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.actionButton}>
                        <Video size={16} color="#64748B" />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View style={styles.rideInfo}>
                    <Text style={styles.rideIdText}>
                      Ride #{conversation.rideId}
                    </Text>
                  </View>
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {filteredConversations.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No conversations found</Text>
            <Text style={styles.emptyStateSubtext}>
              Your messages with drivers will appear here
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
  title: {
    fontSize: 24,
    fontFamily: 'Poppins-SemiBold',
    color: '#1E293B',
  },
  moreButton: {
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
  conversationsContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  conversationCard: {
    marginBottom: 12,
  },
  conversationContent: {
    flexDirection: 'row',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  conversationInfo: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  contactName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    flex: 1,
  },
  timestampContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timestamp: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
  },
  unreadBadge: {
    backgroundColor: '#2563EB',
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
  conversationBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  messagePreview: {
    flex: 1,
  },
  roleText: {
    fontSize: 11,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
    marginBottom: 2,
  },
  lastMessage: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
  },
  actionButtons: {
    flexDirection: 'row',
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  rideInfo: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  rideIdText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#059669',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#64748B',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    textAlign: 'center',
  },
});