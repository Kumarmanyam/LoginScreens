import { StyleSheet, Text, TouchableOpacity, View, ImageBackground, Alert } from 'react-native'
import React, { useState } from 'react'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './App';
import { TextInput } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';


type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

type Props = {
  navigation: LoginScreenNavigationProp;
}

const LoginScreen = ({navigation}: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('http://192.168.1.8:3000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        Alert.alert('Login Successful', `Welcome ${email}`);
        navigation.replace('Home');
      } else {
        setError(data.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Something went wrong. Please try again later');
    }
    setLoading(false);
  };


  

  return (
    <ImageBackground
      source={{ uri: 'https://img.freepik.com/premium-photo/abstract-background-beautiful-close-up-image-wallpaper-ai-generated_859483-200869.jpg' }}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.card}>
        <Text style={styles.heading}>Login</Text>

        <TextInput
          placeholder='Email'
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder='Password'
          style={styles.input}
          value={password}
          secureTextEntry
          onChangeText={setPassword}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}
  {loading ? <Text style={styles.loadingText}>Logging in...</Text> : null}

        <View style={styles.buttonContainer}>
          <TouchableOpacity onPress={handleLogin} disabled={loading}>
            <LinearGradient
              colors={['#36D1DC', '#5B86E5']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientButton}
            >
              <Text style={styles.buttonText}>Login</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Sign')}>
            <LinearGradient
              colors={['#8ce746ff', '#1fd0b5ff']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientButton}
            >
              <Text style={styles.buttonText}>Sign In?</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Forgot')}>
            <LinearGradient
              colors={['#654ea3', '#eaafc8']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientButton}
            >
              <Text style={styles.buttonText}>Forgot</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

export default LoginScreen

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: "center" },
  overlay: { ...StyleSheet.absoluteFillObject },
  heading: { fontSize: 24, marginBottom: 20, fontWeight: 'bold', textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: 'black',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
    width: 250,
    backgroundColor: 'rgba(255,255,255,0.6)'
  },
  error: { color: 'red', marginBottom: 10 },
  loadingText: { color: '#36D1DC', marginBottom: 10, fontWeight: '600' },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  gradientButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 3,
    marginHorizontal: 5,
    minWidth: 100,
    alignItems: 'center'
  },
  buttonText: { color: '#fff', fontSize: 14, fontWeight: '600', textAlign: 'center' },
  card: { padding: 20, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.85)', width: 350, alignItems: 'center' }
});