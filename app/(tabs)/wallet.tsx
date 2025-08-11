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
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Wallet, 
  Plus, 
  Minus,
  CreditCard,
  History,
  TrendingUp,
  DollarSign,
  Calendar,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react-native';
import Card from '@/components/Card';
import Button from '@/components/Button';

const transactions = [
  {
    id: '1',
    type: 'ride_payment',
    amount: -45,
    description: 'Ride to New Cairo',
    date: '2024-01-15',
    time: '09:30 AM',
    status: 'completed',
    rideId: 'R001',
  },
  {
    id: '2',
    type: 'wallet_topup',
    amount: 100,
    description: 'Wallet Top-up',
    date: '2024-01-14',
    time: '02:15 PM',
    status: 'completed',
    paymentMethod: 'Credit Card',
  },
  {
    id: '3',
    type: 'ride_payment',
    amount: -35,
    description: 'Ride to Zamalek',
    date: '2024-01-13',
    time: '06:45 PM',
    status: 'completed',
    rideId: 'R002',
  },
  {
    id: '4',
    type: 'refund',
    amount: 25,
    description: 'Ride Cancellation Refund',
    date: '2024-01-12',
    time: '11:20 AM',
    status: 'completed',
    rideId: 'R003',
  },
];

const paymentMethods = [
  {
    id: '1',
    type: 'card',
    name: 'Visa ending in 4242',
    isDefault: true,
  },
  {
    id: '2',
    type: 'card',
    name: 'Mastercard ending in 8888',
    isDefault: false,
  },
];

export default function WalletScreen() {
  const [balance] = useState(120.50);
  const [selectedTab, setSelectedTab] = useState('overview');

  const tabs = [
    { id: 'overview', title: 'Overview' },
    { id: 'transactions', title: 'Transactions' },
    { id: 'payment', title: 'Payment Methods' },
  ];

  const handleTopUp = () => {
    Alert.alert(
      'Top Up Wallet',
      'Choose amount to add to your wallet',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: '50 EGP', onPress: () => console.log('Top up 50') },
        { text: '100 EGP', onPress: () => console.log('Top up 100') },
        { text: '200 EGP', onPress: () => console.log('Top up 200') },
      ]
    );
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'ride_payment':
        return <ArrowUpRight size={16} color="#EF4444" />;
      case 'wallet_topup':
        return <ArrowDownLeft size={16} color="#10B981" />;
      case 'refund':
        return <ArrowDownLeft size={16} color="#10B981" />;
      default:
        return <DollarSign size={16} color="#64748B" />;
    }
  };

  const getTransactionColor = (amount: number) => {
    return amount > 0 ? '#10B981' : '#EF4444';
  };

  const formatAmount = (amount: number) => {
    const sign = amount > 0 ? '+' : '';
    return `${sign}${amount} EGP`;
  };

  const renderOverview = () => (
    <View>
      {/* Balance Card */}
      <LinearGradient
        colors={['#2563EB', '#3B82F6']}
        style={styles.balanceCard}
      >
        <View style={styles.balanceHeader}>
          <Wallet size={24} color="#FFFFFF" />
          <Text style={styles.balanceLabel}>Current Balance</Text>
        </View>
        <Text style={styles.balanceAmount}>{balance.toFixed(2)} EGP</Text>
        
        <View style={styles.balanceActions}>
          <TouchableOpacity style={styles.balanceButton} onPress={handleTopUp}>
            <Plus size={16} color="#FFFFFF" />
            <Text style={styles.balanceButtonText}>Top Up</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <Card style={styles.statCard}>
          <TrendingUp size={20} color="#10B981" />
          <Text style={styles.statValue}>5</Text>
          <Text style={styles.statLabel}>Rides This Month</Text>
        </Card>
        
        <Card style={styles.statCard}>
          <DollarSign size={20} color="#2563EB" />
          <Text style={styles.statValue}>245 EGP</Text>
          <Text style={styles.statLabel}>Total Spent</Text>
        </Card>
      </View>

      {/* Recent Transactions */}
      <View style={styles.recentSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity onPress={() => setSelectedTab('transactions')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        
        {transactions.slice(0, 3).map((transaction) => (
          <Card key={transaction.id} style={styles.transactionCard}>
            <View style={styles.transactionContent}>
              <View style={styles.transactionLeft}>
                <View style={styles.transactionIcon}>
                  {getTransactionIcon(transaction.type)}
                </View>
                <View style={styles.transactionDetails}>
                  <Text style={styles.transactionDescription}>
                    {transaction.description}
                  </Text>
                  <Text style={styles.transactionDate}>
                    {transaction.date} • {transaction.time}
                  </Text>
                </View>
              </View>
              
              <Text
                style={[
                  styles.transactionAmount,
                  { color: getTransactionColor(transaction.amount) },
                ]}
              >
                {formatAmount(transaction.amount)}
              </Text>
            </View>
          </Card>
        ))}
      </View>
    </View>
  );

  const renderTransactions = () => (
    <View>
      <Text style={styles.sectionTitle}>All Transactions</Text>
      {transactions.map((transaction) => (
        <Card key={transaction.id} style={styles.transactionCard}>
          <View style={styles.transactionContent}>
            <View style={styles.transactionLeft}>
              <View style={styles.transactionIcon}>
                {getTransactionIcon(transaction.type)}
              </View>
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionDescription}>
                  {transaction.description}
                </Text>
                <Text style={styles.transactionDate}>
                  {transaction.date} • {transaction.time}
                </Text>
                {transaction.rideId && (
                  <Text style={styles.rideId}>Ride #{transaction.rideId}</Text>
                )}
              </View>
            </View>
            
            <View style={styles.transactionRight}>
              <Text
                style={[
                  styles.transactionAmount,
                  { color: getTransactionColor(transaction.amount) },
                ]}
              >
                {formatAmount(transaction.amount)}
              </Text>
              <Text style={styles.transactionStatus}>{transaction.status}</Text>
            </View>
          </View>
        </Card>
      ))}
    </View>
  );

  const renderPaymentMethods = () => (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Payment Methods</Text>
        <TouchableOpacity>
          <Text style={styles.addText}>Add New</Text>
        </TouchableOpacity>
      </View>
      
      {paymentMethods.map((method) => (
        <Card key={method.id} style={styles.paymentCard}>
          <View style={styles.paymentContent}>
            <View style={styles.paymentLeft}>
              <CreditCard size={20} color="#64748B" />
              <View style={styles.paymentDetails}>
                <Text style={styles.paymentName}>{method.name}</Text>
                {method.isDefault && (
                  <Text style={styles.defaultLabel}>Default</Text>
                )}
              </View>
            </View>
            
            <TouchableOpacity style={styles.paymentAction}>
              <Text style={styles.paymentActionText}>Edit</Text>
            </TouchableOpacity>
          </View>
        </Card>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wallet</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tab,
                selectedTab === tab.id && styles.activeTab,
              ]}
              onPress={() => setSelectedTab(tab.id)}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab.id && styles.activeTabText,
                ]}
              >
                {tab.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {selectedTab === 'overview' && renderOverview()}
        {selectedTab === 'transactions' && renderTransactions()}
        {selectedTab === 'payment' && renderPaymentMethods()}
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
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins-SemiBold',
    color: '#1E293B',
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  balanceCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  balanceLabel: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255, 255, 255, 0.9)',
    marginLeft: 8,
  },
  balanceAmount: {
    fontSize: 32,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  balanceActions: {
    flexDirection: 'row',
  },
  balanceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  balanceButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
    marginLeft: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
  },
  statValue: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: '#1E293B',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    textAlign: 'center',
  },
  recentSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#1E293B',
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
  },
  addText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
  },
  transactionCard: {
    marginBottom: 12,
  },
  transactionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
  },
  rideId: {
    fontSize: 11,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
    marginTop: 2,
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    marginBottom: 2,
  },
  transactionStatus: {
    fontSize: 11,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    textTransform: 'capitalize',
  },
  paymentCard: {
    marginBottom: 12,
  },
  paymentContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentDetails: {
    marginLeft: 12,
    flex: 1,
  },
  paymentName: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1E293B',
    marginBottom: 2,
  },
  defaultLabel: {
    fontSize: 11,
    fontFamily: 'Inter-Medium',
    color: '#10B981',
  },
  paymentAction: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  paymentActionText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#2563EB',
  },
});