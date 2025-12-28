import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types';

// Screens (we'll create these next)
import SplashScreen from '../screens/auth/SplashScreen';
import OnboardIntro from '../screens/auth/onboarding/OnboardIntro';
import ChooseTraits from '../screens/auth/onboarding/ChooseTraits';
import SetMiniGoal from '../screens/auth/onboarding/SetMiniGoal';
import SignIn from '../screens/auth/SignIn';
import SignUp from '../screens/auth/SignUp';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="OnboardIntro" component={OnboardIntro} />
      <Stack.Screen name="ChooseTraits" component={ChooseTraits} />
      <Stack.Screen name="SetMiniGoal" component={SetMiniGoal} />
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="SignUp" component={SignUp} />
    </Stack.Navigator>
  );
}
