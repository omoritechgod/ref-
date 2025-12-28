import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../types';
import Screen from '../../../components/layout/Screen';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { colors, theme } from '../../../theme';

type SetMiniGoalNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'SetMiniGoal'>;

export default function SetMiniGoal() {
  const navigation = useNavigation<SetMiniGoalNavigationProp>();
  const [goal, setGoal] = useState('');
  const [name, setName] = useState('');

  const handleContinue = () => {
    // Navigate to SignIn where user can choose to continue as guest or login
    navigation.navigate('SignIn');
  };

  const handleSkip = () => {
    navigation.navigate('SignIn');
  };

  return (
    <Screen scrollable style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.emoji}>🎯</Text>
          <Text style={styles.title}>Set Your Mini Goal</Text>
          <Text style={styles.subtitle}>
            What's one thing you'd like to improve this week?
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Your Name (Optional)"
            placeholder="What should we call you?"
            value={name}
            onChangeText={setName}
          />

          <Input
            label="This Week's Goal (Optional)"
            placeholder="E.g., Be more patient with others"
            value={goal}
            onChangeText={setGoal}
            multiline
            numberOfLines={3}
          />

          <Text style={styles.hint}>
            💡 Tip: Start small! Micro-goals lead to big transformations.
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          fullWidth
        />
        <Button
          title="Skip for Now"
          onPress={handleSkip}
          variant="ghost"
          fullWidth
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: theme.spacing.xl,
  },
  content: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing['2xl'],
  },
  emoji: {
    fontSize: 60,
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: theme.typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  form: {
    marginBottom: theme.spacing.xl,
  },
  hint: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.text.secondary,
    fontStyle: 'italic',
    marginTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
  },
  footer: {
    paddingBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
});
