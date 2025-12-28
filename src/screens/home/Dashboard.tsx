import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import Screen from '../../components/layout/Screen';
import { colors, theme } from '../../theme';
import { useAppStore } from '../../store';
import { formatDate } from '../../utils/dates';

export default function Dashboard() {
  const navigation = useNavigation<any>();
  const { user, getStats } = useAppStore();
  const stats = getStats();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <LinearGradient
      colors={['#E8F5F3', '#F0F9F7', '#FFFFFF']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoSmall}>
              <Text style={styles.logoEmoji}>🧘</Text>
            </View>
            <Text style={styles.appTitle}>Reflexa</Text>
          </View>
          <TouchableOpacity style={styles.notificationIcon}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        </View>

        {/* Date */}
        <Text style={styles.dateText}>{formatDate(new Date()).toUpperCase()}</Text>

        {/* Greeting */}
        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>{getGreeting()},</Text>
          <Text style={styles.userName}>{user?.name || 'Guest'}</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <Text style={styles.statIcon}>🔥</Text>
            </View>
            <Text style={styles.statNumber}>{stats.currentStreak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, styles.statIconBlue]}>
              <Text style={styles.statIcon}>📖</Text>
            </View>
            <Text style={styles.statNumber}>{stats.reflectionCount}</Text>
            <Text style={styles.statLabel}>Reflections</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, styles.statIconPurple]}>
              <Text style={styles.statIcon}>💬</Text>
            </View>
            <Text style={styles.statNumber}>{stats.feedbackCount}</Text>
            <Text style={styles.statLabel}>Feedbacks</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.primaryAction}
            onPress={() => navigation.navigate('Reflections')}
            activeOpacity={0.8}
          >
            <View style={styles.primaryActionIcon}>
              <Text style={styles.primaryActionEmoji}>✏️</Text>
            </View>
            <View style={styles.primaryActionText}>
              <Text style={styles.primaryActionTitle}>New</Text>
              <Text style={styles.primaryActionTitle}>Reflection</Text>
              <Text style={styles.primaryActionSubtitle}>Log your day</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryAction}
            onPress={() => navigation.navigate('Feedback')}
            activeOpacity={0.8}
          >
            <View style={styles.secondaryActionIcon}>
              <Text style={styles.secondaryActionEmoji}>👥</Text>
            </View>
            <View style={styles.secondaryActionText}>
              <Text style={styles.secondaryActionTitle}>Request</Text>
              <Text style={styles.secondaryActionTitle}>Feedback</Text>
              <Text style={styles.secondaryActionSubtitle}>Ask peers</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Daily Insight Section */}
        <View style={styles.insightSection}>
          <View style={styles.insightHeader}>
            <Text style={styles.insightTitle}>Daily Insight</Text>
            <TouchableOpacity>
              <Text style={styles.viewHistory}>View History</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.insightCard}>
            <View style={styles.aiBadge}>
              <Text style={styles.aiBadgeText}>AI Suggestion</Text>
            </View>
            <Text style={styles.insightText}>
              {stats.reflectionCount > 0 
                ? "Keep up the great work! Your consistent reflections show real commitment to growth."
                : "Start your journey today! Write your first reflection to begin tracking your personal growth."
              }
            </Text>
            <View style={styles.insightActions}>
              <TouchableOpacity style={styles.insightButton}>
                <Text style={styles.insightButtonIcon}>👍</Text>
                <Text style={styles.insightButtonText}>Helpful</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.insightButton}>
                <Text style={styles.insightButtonIcon}>📌</Text>
                <Text style={styles.insightButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Progress Card */}
        <TouchableOpacity 
          style={styles.progressCard}
          onPress={() => navigation.navigate('Gamification')}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#6366F1', '#8B5CF6']}
            style={styles.progressGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.progressContent}>
              <View>
                <Text style={styles.progressTitle}>7-Day Mindfulness</Text>
                <Text style={styles.progressSubtitle}>
                  Day {Math.min(stats.currentStreak, 7)} of 7 • Keep it up!
                </Text>
              </View>
              <View style={styles.progressPercentage}>
                <Text style={styles.progressPercentageText}>
                  {Math.min(Math.round((stats.currentStreak / 7) * 100), 100)}%
                </Text>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoSmall: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  logoEmoji: {
    fontSize: 22,
  },
  appTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.text.primary,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bellIcon: {
    fontSize: 20,
  },
  dateText: {
    fontSize: theme.typography.fontSize.xs,
    color: colors.text.secondary,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xs,
    letterSpacing: 0.5,
  },
  greetingContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  greeting: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.text.primary,
  },
  userName: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.primary.main,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFE8E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  statIconBlue: {
    backgroundColor: '#E3F2FD',
  },
  statIconPurple: {
    backgroundColor: '#F3E5F5',
  },
  statIcon: {
    fontSize: 24,
  },
  statNumber: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    fontSize: theme.typography.fontSize.xs,
    color: colors.text.secondary,
  },
  actionsRow: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  primaryAction: {
    flex: 1.2,
    backgroundColor: colors.primary.main,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    ...theme.shadows.md,
  },
  primaryActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  primaryActionEmoji: {
    fontSize: 26,
  },
  primaryActionText: {
    flex: 1,
  },
  primaryActionTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.white,
    lineHeight: theme.typography.fontSize.lg * 1.2,
  },
  primaryActionSubtitle: {
    fontSize: theme.typography.fontSize.xs,
    color: colors.white,
    opacity: 0.85,
    marginTop: theme.spacing.xs,
  },
  secondaryAction: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  secondaryActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E8F5F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  secondaryActionEmoji: {
    fontSize: 26,
  },
  secondaryActionText: {
    alignItems: 'center',
  },
  secondaryActionTitle: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.text.primary,
    lineHeight: theme.typography.fontSize.base * 1.2,
  },
  secondaryActionSubtitle: {
    fontSize: theme.typography.fontSize.xs,
    color: colors.text.secondary,
    marginTop: theme.spacing.xs,
  },
  insightSection: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  insightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  insightTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.text.primary,
  },
  viewHistory: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.primary.main,
    fontWeight: theme.typography.fontWeight.medium,
  },
  insightCard: {
    backgroundColor: colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    ...theme.shadows.sm,
  },
  aiBadge: {
    backgroundColor: '#E8F5F3',
    alignSelf: 'flex-start',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
  },
  aiBadgeText: {
    fontSize: theme.typography.fontSize.xs,
    color: colors.primary.main,
    fontWeight: theme.typography.fontWeight.semibold,
  },
  insightText: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.text.primary,
    lineHeight: theme.typography.fontSize.sm * 1.6,
    marginBottom: theme.spacing.md,
  },
  insightActions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  insightButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: colors.background.secondary,
    borderRadius: theme.borderRadius.md,
  },
  insightButtonIcon: {
    fontSize: 16,
    marginRight: theme.spacing.xs,
  },
  insightButtonText: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.text.primary,
    fontWeight: theme.typography.fontWeight.medium,
  },
  progressCard: {
    marginHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    ...theme.shadows.lg,
  },
  progressGradient: {
    padding: theme.spacing.lg,
  },
  progressContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.white,
    marginBottom: theme.spacing.xs,
  },
  progressSubtitle: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.white,
    opacity: 0.9,
  },
  progressPercentage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  progressPercentageText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.white,
  },
  bottomSpacer: {
    height: theme.spacing.xl,
  },
});
