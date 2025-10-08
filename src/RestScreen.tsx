import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import LinearGradient from 'react-native-linear-gradient';

type Props = NativeStackScreenProps<RootStackParamList, 'ResetScreen'>;

const ResetScreen = ({ route, navigation }: Props) => {
  const { email } = route.params;
  const [password, setPassword] = useState('');

  const handleReset = async () => {
    if (!password) {
      Alert.alert('⚠️ Please enter a new password');
      return;
    }

    try {
      const res = await fetch('http://192.168.1.8:3000/update_password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword: password }),
      });

      const text = await res.text();
      let data;

      try {
        data = JSON.parse(text);
      } catch (e) {
        console.error('Invalid JSON:', text);
        Alert.alert('❌ Server Error', 'Unexpected server response');
        return;
      }

      if (res.ok && data.success) {
        Alert.alert('✅ Password Reset', 'You can now log in', [
          { text: 'OK', onPress: () => navigation.navigate('Login') },
        ]);
      } else {
        Alert.alert('❌ Reset Failed', data.message || 'Something went wrong');
      }
    } catch (err: any) {
      Alert.alert('❌ Error', err.message || 'Network error');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>

      <Text style={styles.label}>Resetting password for:</Text>
      <Text style={styles.email}>{email}</Text>

      <Text style={styles.label}>New Password</Text>
      <TextInput
        secureTextEntry
        style={styles.input}
        placeholder="Enter new password"
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity onPress={handleReset}>
        <LinearGradient colors={['#36D1DC', '#5B86E5']} style={styles.button}>
          <Text style={styles.buttonText}>Reset Password</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default ResetScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f2f9ff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  label: {
    alignSelf: 'flex-start',
    marginLeft: 10,
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  email: {
    alignSelf: 'flex-start',
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    width: '100%',
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  button: {
    paddingVertical: 12,
    borderRadius: 25,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 1,
    fontSize: 16,
  },
});
