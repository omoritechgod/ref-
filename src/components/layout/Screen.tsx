import React from 'react';
import { View, ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, theme } from '../../theme';

interface ScreenProps {
  children: React.ReactNode;
  gradient?: boolean;
  scrollable?: boolean;
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
}

export default function Screen({
  children,
  gradient = false,
  scrollable = false,
  style,
  contentContainerStyle,
}: ScreenProps) {
  const Container = scrollable ? ScrollView : View;

  if (gradient) {
    return (
      <LinearGradient
        colors={colors.background.gradient}
        style={styles.gradientContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView style={styles.safeArea}>
          <Container
            style={[styles.container, style]}
            contentContainerStyle={scrollable ? contentContainerStyle : undefined}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </Container>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, styles.whiteBackground]}>
      <Container
        style={[styles.container, style]}
        contentContainerStyle={scrollable ? contentContainerStyle : undefined}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </Container>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  whiteBackground: {
    backgroundColor: colors.white,
  },
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
});
