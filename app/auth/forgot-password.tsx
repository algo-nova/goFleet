import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Phone, Mail } from 'lucide-react-native';
import Input from '@/components/Input';
import Button from '@/components/Button';

export default function ForgotPasswordScreen() {
  const [contact, setContact] = useState('');
  const [contactType, setContactType] = useState<'phone' | 'email'>('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendCode = async () => {
    if (!contact.trim()) {
      setError(`Please enter your ${contactType}`);
      return;
    }

    setLoading(true);
    setError('');
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      if (contactType === 'phone') {
        router.push(`/auth/otp-verification?phone=${contact}&type=reset`);
      } else {
        // For email, show success message
        router.push('/auth/login');
      }
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color="#64748B" />
          </TouchableOpacity>
          
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>
            Enter your {contactType} and we'll send you a code to reset your password
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                contactType === 'phone' && styles.toggleButtonActive,
              ]}
              onPress={() => {
                setContactType('phone');
                setContact('');
                setError('');
              }}
            >
              <Phone size={16} color={contactType === 'phone' ? '#FFFFFF' : '#64748B'} />
              <Text
                style={[
                  styles.toggleText,
                  contactType === 'phone' && styles.toggleTextActive,
                ]}
              >
                Phone
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.toggleButton,
                contactType === 'email' && styles.toggleButtonActive,
              ]}
              onPress={() => {
                setContactType('email');
                setContact('');
                setError('');
              }}
            >
              <Mail size={16} color={contactType === 'email' ? '#FFFFFF' : '#64748B'} />
              <Text
                style={[
                  styles.toggleText,
                  contactType === 'email' && styles.toggleTextActive,
                ]}
              >
                Email
              </Text>
            </TouchableOpacity>
          </View>

          <Input
            placeholder={contactType === 'phone' ? 'Enter phone number' : 'Enter email address'}
            value={contact}
            onChangeText={(text) => {
              setContact(text);
              setError('');
            }}
            keyboardType={contactType === 'phone' ? 'phone-pad' : 'email-address'}
            leftIcon={contactType === 'phone' ? 
              <Phone size={20} color="#64748B" /> : 
              <Mail size={20} color="#64748B" />
            }
            error={error}
          />

          <Button
            title={loading ? 'Sending Code...' : 'Send Reset Code'}
            onPress={handleSendCode}
            disabled={loading}
            style={styles.sendButton}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Remember your password?{' '}
            <Text 
              style={styles.footerLink}
              onPress={() => router.back()}
            >
              Sign in
            </Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins-Bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
    lineHeight: 24,
  },
  form: {
    paddingHorizontal: 24,
    flex: 1,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  toggleButtonActive: {
    backgroundColor: '#2563EB',
  },
  toggleText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#64748B',
    marginLeft: 8,
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  sendButton: {
    marginTop: 16,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748B',
  },
  footerLink: {
    color: '#2563EB',
    fontFamily: 'Inter-SemiBold',
  },
});