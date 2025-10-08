// SigninPage.tsx
import React, { useState } from 'react';
import {
  StyleSheet, Text, TouchableOpacity, View,
  ImageBackground, TextInput, Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './App';

type SignNavigationScreen = NativeStackNavigationProp<RootStackParamList, 'Sign'>;

type Props = {
  navigation: SignNavigationScreen;
};

const SigninPage = ({ navigation }: Props) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSendOtp = async () => {
    console.log("==> handleSendOtp called:", { name, email, password });
    if (!name || !email || !password) {
      setError('⚠ Please fill all fields');
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setError('❌ Please enter a valid email');
      return;
    }

    try {
      const res = await fetch('http://192.168.1.8:3000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, password }),
      });
      console.log("fetch status:", res.status);
      const data = await res.json();
      console.log("response data:", data);

      if (data.message === "User registered. OTP sent to email.") {
        Alert.alert('✅ OTP Sent', 'Check your email for the OTP.');
        navigation.navigate('Otp',{email});
      } else {
        setError(data.message || 'Failed to send OTP');
      }
    } catch (err: any) {
      console.error("fetch error:", err);
      setError(err.message || 'Network error');
    }
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80' }}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.heading}>Create an Account</Text>

          <TextInput
            placeholder="Username"
            value={name}
            style={styles.input}
            onChangeText={setName}
          />

          <TextInput
            placeholder="Email"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <TextInput
            placeholder="Password"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity onPress={handleSendOtp}>
            <LinearGradient
              colors={["#36D1DC", "#5B86E5"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientButton}
            >
              <Text style={styles.buttonText}>Send OTP</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

export default SigninPage;

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(44,62,80,0.5)',
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 16,
    padding: 30,
    width: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    alignItems: 'center',
  },
  heading: {
    fontSize: 26,
    marginBottom: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  input: {
    borderWidth: 1,
    borderColor: '#36D1DC',
    padding: 12,
    marginBottom: 15,
    borderRadius: 10,
    width: 250,
    backgroundColor: 'rgba(255,255,255,0.8)',
    fontSize: 16,
  },
  error: { color: '#e74c3c', marginBottom: 10, fontWeight: '600' },
  gradientButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 25,
    minWidth: 140,
    alignItems: 'center',
    shadowColor: '#36D1DC',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '700', letterSpacing: 1 },
});