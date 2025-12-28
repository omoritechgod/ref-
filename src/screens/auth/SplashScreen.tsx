import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types';
import { useAppStore } from '../../store';
import { colors, theme } from '../../theme';

type SplashScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Splash'>;

export default function SplashScreen() {
  const navigation = useNavigation<SplashScreenNavigationProp>();
  const { isOnboarded } = useAppStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOnboarded) {
        navigation.replace('OnboardIntro');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isOnboarded, navigation]);

  return (
    <LinearGradient
      colors={colors.background.gradient}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.content}>
        {/* Temporary Logo Circle - REPLACE with Image when assets are ready */}
        <View style={styles.logoCircle}>
          <Text style={styles.logoEmoji}>🧘‍♀️</Text>
        </View>

        {/* App Name */}
        <Text style={styles.appName}>Reflexa</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  logoEmoji: {
    fontSize: 50,
  },
  appName: {
    fontSize: theme.typography.fontSize['5xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.white,
    letterSpacing: 1,
  },
});
