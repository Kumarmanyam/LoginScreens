import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ImageBackground,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from './App';

type OtpScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Otp'>;
type OtpScreenRouteProp = RouteProp<RootStackParamList, 'Otp'>;

type Props = {
  navigation: OtpScreenNavigationProp;
  route: OtpScreenRouteProp;
};

const OtpScreen: React.FC<Props> = ({ navigation, route }) => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const { email } = route.params;

  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      setError('⚠️ Please enter the OTP');
      return;
    }

    try {
      const res = await fetch('http://192.168.1.8:3000/verify_otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();
      console.log('OTP Verification Response:', data);

      // Adjust according to your actual backend response
      if (
        res.ok &&
        (data.success === true ||
          data.message?.toLowerCase().includes('verified'))
      ) {
        Alert.alert('✅ OTP Verified', 'Your account has been created!');
        navigation.replace('Home');
      } else {
        setError(data.message || '❌ Invalid OTP');
      }
    } catch (err: any) {
      console.error('OTP verification error:', err);
      setError('❌ Network error. Please try again.');
    }
  };

  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1586281380349-632531db7ed5?auto=format&fit=crop&w=800&q=80',
      }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.heading}>Enter OTP</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter 6-digit OTP"
            keyboardType="number-pad"
            maxLength={6}
            value={otp}
            onChangeText={setOtp}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity onPress={handleVerifyOtp}>
            <LinearGradient colors={['#36D1DC', '#5B86E5']} style={styles.button}>
              <Text style={styles.buttonText}>Verify</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(44,62,80,0.5)',
  },
  card: {
    width: 300,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2c3e50',
  },
  input: {
    borderWidth: 1,
    borderColor: '#36D1DC',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    width: '100%',
    fontSize: 16,
    backgroundColor: '#f0f0f0',
    textAlign: 'center',
    letterSpacing: 4,
  },
  error: {
    color: '#e74c3c',
    marginBottom: 10,
    fontWeight: '600',
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
});

export default OtpScreen;
