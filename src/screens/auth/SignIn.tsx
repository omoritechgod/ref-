import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types';
import { colors, theme } from '../../theme';
import { useAppStore } from '../../store';
import { generateId } from '../../utils/dates';

type SignInNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'SignIn'>;

export default function SignIn() {
  const navigation = useNavigation<SignInNavigationProp>();
  const { setUser, completeOnboarding } = useAppStore();

  const handleContinueAsGuest = () => {
    const guestUser = {
      id: generateId(),
      name: 'Guest User',
      isGuest: true,
    };

    setUser(guestUser);
    completeOnboarding();
  };

  const handleGoogleLogin = () => {
    alert('Google login will be available in the next update!');
  };

  const handleFacebookLogin = () => {
    alert('Facebook login will be available in the next update!');
  };

  return (
    <LinearGradient
      colors={colors.background.gradient}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.content}>
        {/* Logo - Temporary emoji version */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🧘‍♀️</Text>
          </View>
          <Text style={styles.appName}>Reflexa</Text>
          <Text style={styles.tagline}>Find your inner balance</Text>
        </View>
      </View>

      {/* Bottom Actions with Glassmorphism */}
      <View style={styles.actions}>
        {/* Continue as Guest - Glassmorphism */}
        <TouchableOpacity
          style={styles.guestButton}
          onPress={handleContinueAsGuest}
          activeOpacity={0.8}
        >
          <Text style={styles.guestIcon}>👤</Text>
          <Text style={styles.guestButtonText}>Continue as Guest</Text>
        </TouchableOpacity>

        <Text style={styles.divider}>Or connect with</Text>

        {/* Google Login - Glassmorphism */}
        <TouchableOpacity
          style={styles.socialButton}
          onPress={handleGoogleLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.socialIconText}>G</Text>
          <Text style={styles.socialButtonText}>Login with Google</Text>
        </TouchableOpacity>

        {/* Facebook Login - Glassmorphism */}
        <TouchableOpacity
          style={[styles.socialButton, styles.facebookButton]}
          onPress={handleFacebookLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.socialIconText}>f</Text>
          <Text style={styles.socialButtonText}>Login with Facebook</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          By continuing, you agree to our{' '}
          <Text style={styles.termsLink}>Terms</Text> &{' '}
          <Text style={styles.termsLink}>Privacy Policy</Text>
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  logoEmoji: {
    fontSize: 60,
  },
  appName: {
    fontSize: theme.typography.fontSize['5xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.white,
    marginBottom: theme.spacing.sm,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: theme.typography.fontSize.lg,
    color: colors.white,
    opacity: 0.95,
  },
  actions: {
    paddingBottom: theme.spacing.xl,
  },
  guestButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: theme.borderRadius['2xl'],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  guestIcon: {
    fontSize: 22,
    marginRight: theme.spacing.sm,
  },
  guestButtonText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: colors.primary.main,
  },
  divider: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.white,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
    opacity: 0.85,
  },
  socialButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: theme.borderRadius['2xl'],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  facebookButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  socialIconText: {
    fontSize: 20,
    marginRight: theme.spacing.md,
    color: colors.white,
    fontWeight: theme.typography.fontWeight.bold,
  },
  socialButtonText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.medium,
    color: colors.white,
  },
  terms: {
    fontSize: theme.typography.fontSize.xs,
    color: colors.white,
    textAlign: 'center',
    marginTop: theme.spacing.lg,
    opacity: 0.75,
  },
  termsLink: {
    textDecorationLine: 'underline',
  },
});
