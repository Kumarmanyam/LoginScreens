// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './LoginScreen';
import HomeScreen from './HomeScreen';
import SigninPage from './SigninPage';
import ForgotScreen from './ForgotScreen';
import OtpScreen from './OtpScreen';
import RestScreen from './RestScreen'

export type RootStackParamList = {
  Login: undefined;
  Sign: undefined;
  Forgot: undefined;
  Otp: { email: string;};
  Home: undefined;
  ResetScreen: { email: string };
};


const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Sign" component={SigninPage} />
      <Stack.Screen name="Forgot" component={ForgotScreen} /> 
      <Stack.Screen name="Otp" component={OtpScreen} />
      <Stack.Screen name="ResetScreen" component={RestScreen} />
    </Stack.Navigator>
  </NavigationContainer>
</GestureHandlerRootView>
  );
};

export default App;
