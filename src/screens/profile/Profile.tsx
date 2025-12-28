import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Screen from '../../components/layout/Screen';
import Button from '../../components/ui/Button';
import { colors, theme } from '../../theme';
import { useAppStore } from '../../store';
import { clearAllData } from '../../utils/storageHelpers';

export default function Profile() {
  const { user, logout } = useAppStore();

  const handleLogout = () => {
    logout();
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will reset the app to onboarding. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear Data',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            logout();
          },
        },
      ]
    );
  };

  return (
    <Screen style={styles.container}>
      <View style={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.charAt(0).toUpperCase() || 'G'}
          </Text>
        </View>
        <Text style={styles.name}>{user?.name || 'Guest'}</Text>
        {user?.isGuest && (
          <Text style={styles.guestBadge}>Guest User</Text>
        )}
        <Text style={styles.subtitle}>Full profile coming soon!</Text>
      </View>
      
      <View style={styles.actions}>
        <Button
          title="Logout"
          onPress={handleLogout}
          variant="outline"
          fullWidth
        />
        
        {/* Clear Data Button for Testing */}
        <Button
          title="🔄 Clear Data & Reset (Testing)"
          onPress={handleClearData}
          variant="ghost"
          fullWidth
        />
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  avatarText: {
    fontSize: theme.typography.fontSize['5xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.white,
  },
  name: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  guestBadge: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.text.secondary,
    backgroundColor: colors.background.secondary,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    marginBottom: theme.spacing.md,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.base,
    color: colors.text.secondary,
  },
  actions: {
    paddingBottom: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
});
