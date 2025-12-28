// User Types
export interface User {
  id: string;
  name: string;
  avatar?: string;
  isGuest: boolean;
  email?: string;
  createdAt?: string;
}

// Reflection Types
export interface Reflection {
  id: string;
  date: string;
  title: string;
  content: string;
  mood?: string;
  tags?: string[];
  createdAt: string;
  updatedAt?: string;
}

// Feedback Types
export type FeedbackSenderType = 'anonymous' | 'identified';

export interface Feedback {
  id: string;
  senderType: FeedbackSenderType;
  message: string;
  date: string;
  rating?: number;
  trait?: string;
  isRead?: boolean;
}

// Streak Types
export interface Streak {
  currentStreak: number;
  longestStreak: number;
  lastReflectionDate: string | null;
  reflectionDates: string[];
}

// Badge Types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  unlockedAt?: string;
  requirement: string;
  category: 'reflection' | 'feedback' | 'streak' | 'special';
}

// Character Trait Types
export interface CharacterTrait {
  id: string;
  name: string;
  description: string;
  icon: string;
  isSelected?: boolean;
}

// Onboarding Types
export interface OnboardingState {
  hasSeenOnboarding: boolean;
  selectedTraits: string[];
  miniGoal?: string;
  notificationsEnabled: boolean;
}

// Navigation Types
export type AuthStackParamList = {
  Splash: undefined;
  OnboardIntro: undefined;
  ChooseTraits: undefined;
  SetMiniGoal: undefined;
  SignIn: undefined;
  SignUp: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Reflections: undefined;
  Feedback: undefined;
  Gamification: undefined;
  Profile: undefined;
};

export type ReflectionStackParamList = {
  ReflectionList: undefined;
  ReflectionDetail: { reflectionId: string };
  NewReflection: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

// Stats Types
export interface DashboardStats {
  reflectionCount: number;
  feedbackCount: number;
  currentStreak: number;
  badgesUnlocked: number;
  xp?: number;
  level?: number;
}

// Notification Types
export interface NotificationSettings {
  dailyReminder: boolean;
  reminderTime: string;
  feedbackAlerts: boolean;
  streakAlerts: boolean;
  badgeAlerts: boolean;
}

// App State Types
export interface AppState {
  isOnboarded: boolean;
  isAuthenticated: boolean;
  user: User | null;
  reflections: Reflection[];
  feedback: Feedback[];
  streak: Streak;
  badges: Badge[];
  stats: DashboardStats;
}
