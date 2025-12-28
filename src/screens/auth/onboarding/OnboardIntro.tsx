import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../types';
import Screen from '../../../components/layout/Screen';
import Button from '../../../components/ui/Button';
import { colors, theme } from '../../../theme';

type OnboardIntroNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'OnboardIntro'>;

export default function OnboardIntro() {
  const navigation = useNavigation<OnboardIntroNavigationProp>();

  const handleGetStarted = () => {
    navigation.navigate('ChooseTraits');
  };

  const handleLogin = () => {
    navigation.navigate('SignIn');
  };

  return (
    <Screen style={styles.container}>
      <View style={styles.content}>
        {/* Logo - Temporary emoji version */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🧘‍♀️</Text>
          </View>
          <Text style={styles.appName}>Reflexa</Text>
        </View>

        {/* Illustration Placeholder */}
        <View style={styles.illustrationContainer}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.progressBar} />
            </View>
            <View style={styles.cardBody}>
              <View style={styles.sparkle}>
                <Text style={styles.sparkleIcon}>✨</Text>
              </View>
              <View style={styles.progressLine} />
            </View>
            <View style={styles.dailyReflection}>
              <Text style={styles.dailyReflectionText}>Daily Reflection</Text>
            </View>
          </View>

          {/* Side icons */}
          <View style={styles.sideIconLeft}>
            <Text style={styles.sideIcon}>🧠</Text>
          </View>
          <View style={styles.sideIconRight}>
            <Text style={styles.sideIcon}>🏆</Text>
          </View>
        </View>

        {/* Title & Description */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>
            Grow with every{'\n'}
            <Text style={styles.titleHighlight}>reflection</Text>
          </Text>
          <Text style={styles.description}>
            Build character, track your daily insights, and receive personalized AI nudges to become your best self.
          </Text>
        </View>

        {/* Pagination Dots */}
        <View style={styles.pagination}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>

      {/* Bottom Actions */}
      <View style={styles.actions}>
        <Button
          title="Get Started"
          onPress={handleGetStarted}
          variant="primary"
          fullWidth
        />
        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <Button
            title="Log in"
            onPress={handleLogin}
            variant="ghost"
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    paddingTop: theme.spacing['2xl'],
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing['2xl'],
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  logoEmoji: {
    fontSize: 50,
  },
  appName: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.text.primary,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing['2xl'],
    position: 'relative',
    height: 200,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: theme.borderRadius['2xl'],
    padding: theme.spacing.lg,
    width: '80%',
    ...theme.shadows.lg,
  },
  cardHeader: {
    marginBottom: theme.spacing.md,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.primary.main,
    borderRadius: theme.borderRadius.full,
    width: '40%',
  },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  sparkle: {
    marginRight: theme.spacing.md,
  },
  sparkleIcon: {
    fontSize: 24,
  },
  progressLine: {
    flex: 1,
    height: 4,
    backgroundColor: colors.border.light,
    borderRadius: theme.borderRadius.full,
  },
  dailyReflection: {
    backgroundColor: colors.primary.light,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    alignItems: 'center',
  },
  dailyReflectionText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold,
    color: colors.primary.dark,
  },
  sideIconLeft: {
    position: 'absolute',
    left: 20,
    top: 80,
    backgroundColor: '#E8F0FF',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sideIconRight: {
    position: 'absolute',
    right: 20,
    top: 40,
    backgroundColor: '#FFF8E1',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sideIcon: {
    fontSize: 28,
  },
  textContainer: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
    lineHeight: theme.typography.fontSize['3xl'] * 1.3,
  },
  titleHighlight: {
    color: colors.primary.main,
  },
  description: {
    fontSize: theme.typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.base * 1.6,
    paddingHorizontal: theme.spacing.md,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border.main,
  },
  dotActive: {
    backgroundColor: colors.primary.main,
    width: 24,
  },
  actions: {
    paddingBottom: theme.spacing.lg,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: theme.spacing.md,
  },
  loginText: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.text.secondary,
  },
});
