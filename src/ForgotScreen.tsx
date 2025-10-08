import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity, Alert, TextInput, ImageBackground,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import LinearGradient from 'react-native-linear-gradient';


type Props = NativeStackScreenProps<RootStackParamList, 'Forgot'>;

const ForgotScreen = ({ navigation }: Props) => {
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const emailRegex = /\S+@\S+\.\S+/;

  const handleSendOtp = async () => {
    if (!email) return Alert.alert('⚠️ Please enter your email');
    if (!emailRegex.test(email)) return Alert.alert('❌ Invalid email');

    try {
      setLoading(true);
      const res = await fetch('http://192.168.1.8:3000/forgot_password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        Alert.alert('✅ OTP Sent', 'Check your email for OTP');
        setOtpSent(true);
      } else {
        Alert.alert('❌ Failed', data.message || 'Failed to send OTP');
      }
    } catch (err: any) {
      Alert.alert('⚠️ Network Error', err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) return Alert.alert('⚠️ Please enter the OTP');

    try {
      setLoading(true);
      const res = await fetch('http://192.168.1.8:3000/verify_otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        Alert.alert('✅ Verified', 'OTP verified successfully');
        navigation.navigate('ResetScreen', { email }); // Assuming screen exists
      } else {
        Alert.alert('❌ Invalid OTP', data.message || 'Incorrect OTP');
      }
    } catch (err: any) {
      Alert.alert('⚠️ Network Error', err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = () => {
    handleSendOtp();
    setOtp('');
  };

  return (
    <ImageBackground
      source={{ uri: 'https://static.vecteezy.com/system/resources/previews/033/210/477/non_2x/abstract-blue-background-with-white-clouds-sky-mountain-abstract-blue-background-with-smooth-lines-and-waves-illustration-vector.jpg' }}
      style={styles.container}
      resizeMode='cover'
    >
      <View>
        <Text style={styles.heading}>Forgot Password</Text>

        <TextInput
          placeholder="Enter Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
          editable={!otpSent} // Prevent email change after OTP sent
        />

        {!otpSent && (
          <TouchableOpacity onPress={handleSendOtp} disabled={loading}>
            <LinearGradient colors={['#6a11cb', '#2575fc']} style={styles.button}>
              <Text style={styles.buttonText}>{loading ? 'Sending OTP...' : 'Send OTP'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {otpSent && (
          <>
            <TextInput
              placeholder="Enter OTP"
              value={otp}
              onChangeText={setOtp}
              style={styles.input}
              keyboardType="number-pad"
              maxLength={6}
            />

            <TouchableOpacity onPress={handleVerifyOtp} disabled={loading}>
              <LinearGradient colors={['#11998e', '#38ef7d']} style={styles.button}>
                <Text style={styles.buttonText}>{loading ? 'Verifying...' : 'Verify OTP'}</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleResendOtp} disabled={loading}>
              <LinearGradient colors={['#f12711', '#f5af19']} style={styles.button}>
                <Text style={styles.buttonText}>{loading ? 'Resending...' : 'Resend OTP'}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ImageBackground>
  );
};

export default ForgotScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#000' },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 10,
    marginBottom: 20,
    borderRadius: 8,
    width: 250,
    backgroundColor: 'rgba(255,255,255,0.8)',
  },
  button: {
    width: 250,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});
