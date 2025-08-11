import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, User, Phone, Lock, Mail, MapPin } from 'lucide-react-native';
import Input from '@/components/Input';
import Button from '@/components/Button';

export default function RegisterScreen() {
  const { role } = useLocalSearchParams();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
    address: '',
    nationalId: '',
    licenseNumber: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (role === 'driver') {
      if (!formData.nationalId.trim()) {
        newErrors.nationalId = 'National ID is required for drivers';
      }
      if (!formData.licenseNumber.trim()) {
        newErrors.licenseNumber = 'License number is required for drivers';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.push(`/auth/otp-verification?phone=${formData.phoneNumber}`);
    }, 1500);
  };

  const getRoleTitle = () => {
    switch (role) {
      case 'user': return 'Create Passenger Account';
      case 'driver': return 'Create Driver Account';
      case 'admin': return 'Create Admin Account';
      default: return 'Create Account';
    }
  };

  const getRoleColor = () => {
    switch (role) {
      case 'user': return ['#2563EB', '#3B82F6'];
      case 'driver': return ['#059669', '#10B981'];
      case 'admin': return ['#EA580C', '#F97316'];
      default: return ['#2563EB', '#3B82F6'];
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <ArrowLeft size={24} color="#64748B" />
            </TouchableOpacity>
            
            <Text style={styles.title}>{getRoleTitle()}</Text>
            <Text style={styles.subtitle}>
              Join GoFleet and start your journey
            </Text>
          </View>

          <View style={styles.form}>
            <Input
              label="Full Name"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChangeText={(text) => setFormData({...formData, fullName: text})}
              leftIcon={<User size={20} color="#64748B" />}
              error={errors.fullName}
            />

            <Input
              label="Email Address"
              placeholder="Enter your email"
              value={formData.email}
              onChangeText={(text) => setFormData({...formData, email: text})}
              keyboardType="email-address"
              leftIcon={<Mail size={20} color="#64748B" />}
              error={errors.email}
            />

            <Input
              label="Phone Number"
              placeholder="Enter your phone number"
              value={formData.phoneNumber}
              onChangeText={(text) => setFormData({...formData, phoneNumber: text})}
              keyboardType="phone-pad"
              leftIcon={<Phone size={20} color="#64748B" />}
              error={errors.phoneNumber}
            />

            <Input
              label="Address"
              placeholder="Enter your address"
              value={formData.address}
              onChangeText={(text) => setFormData({...formData, address: text})}
              leftIcon={<MapPin size={20} color="#64748B" />}
            />

            {role === 'driver' && (
              <>
                <Input
                  label="National ID"
                  placeholder="Enter your national ID"
                  value={formData.nationalId}
                  onChangeText={(text) => setFormData({...formData, nationalId: text})}
                  error={errors.nationalId}
                />

                <Input
                  label="License Number"
                  placeholder="Enter your license number"
                  value={formData.licenseNumber}
                  onChangeText={(text) => setFormData({...formData, licenseNumber: text})}
                  error={errors.licenseNumber}
                />
              </>
            )}

            <Input
              label="Password"
              placeholder="Create a password"
              value={formData.password}
              onChangeText={(text) => setFormData({...formData, password: text})}
              secureTextEntry
              leftIcon={<Lock size={20} color="#64748B" />}
              error={errors.password}
            />

            <Input
              label="Confirm Password"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChangeText={(text) => setFormData({...formData, confirmPassword: text})}
              secureTextEntry
              leftIcon={<Lock size={20} color="#64748B" />}
              error={errors.confirmPassword}
            />

            <Button
              title={loading ? 'Creating Account...' : 'Create Account'}
              onPress={handleRegister}
              disabled={loading}
              colors={getRoleColor()}
              style={styles.registerButton}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Already have an account?{' '}
              <Text 
                style={styles.footerLink}
                onPress={() => router.push(`/auth/login?role=${role}`)}
              >
                Sign in
              </Text>
            </Text>
          </View>
        </ScrollView>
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
    paddingBottom: 32,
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
  },
  form: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  registerButton: {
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