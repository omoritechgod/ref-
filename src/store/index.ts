import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { 
  User, 
  Reflection, 
  Feedback, 
  Streak, 
  Badge, 
  DashboardStats 
} from '../types';
import { calculateStreak, getTodayString, generateId } from '../utils/dates';

interface AppStore {
  // User State
  user: User | null;
  isOnboarded: boolean;
  isAuthenticated: boolean;
  
  // Data
  reflections: Reflection[];
  feedback: Feedback[];
  streak: Streak;
  badges: Badge[];
  
  // User Actions
  setUser: (user: User) => void;
  logout: () => void;
  completeOnboarding: () => void;
  updateUserName: (name: string) => void;
  
  // Reflection Actions
  addReflection: (reflection: Omit<Reflection, 'id' | 'createdAt'>) => void;
  updateReflection: (id: string, updates: Partial<Reflection>) => void;
  deleteReflection: (id: string) => void;
  getReflection: (id: string) => Reflection | undefined;
  
  // Feedback Actions
  addFeedback: (feedback: Omit<Feedback, 'id'>) => void;
  markFeedbackAsRead: (id: string) => void;
  deleteFeedback: (id: string) => void;
  
  // Streak Actions
  updateStreak: () => void;
  
  // Badge Actions
  unlockBadge: (badgeId: string) => void;
  checkBadgeRequirements: () => void;
  
  // Stats
  getStats: () => DashboardStats;
}

const initialBadges: Badge[] = [
  {
    id: 'first-reflection',
    name: 'First Step',
    description: 'Write your first reflection',
    icon: '✍️',
    isUnlocked: false,
    requirement: 'Write 1 reflection',
    category: 'reflection',
  },
  {
    id: 'week-streak',
    name: 'Consistent Mind',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    isUnlocked: false,
    requirement: 'Maintain a 7-day streak',
    category: 'streak',
  },
  {
    id: 'ten-reflections',
    name: 'Dedicated Thinker',
    description: 'Write 10 reflections',
    icon: '📚',
    isUnlocked: false,
    requirement: 'Write 10 reflections',
    category: 'reflection',
  },
  {
    id: 'first-feedback',
    name: 'Open to Growth',
    description: 'Receive your first feedback',
    icon: '💬',
    isUnlocked: false,
    requirement: 'Receive 1 feedback',
    category: 'feedback',
  },
  {
    id: 'month-streak',
    name: 'Mindful Master',
    description: 'Maintain a 30-day streak',
    icon: '🏆',
    isUnlocked: false,
    requirement: 'Maintain a 30-day streak',
    category: 'streak',
  },
];

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial State
      user: null,
      isOnboarded: false,
      isAuthenticated: false,
      reflections: [],
      feedback: [],
      streak: {
        currentStreak: 0,
        longestStreak: 0,
        lastReflectionDate: null,
        reflectionDates: [],
      },
      badges: initialBadges,
      
      // User Actions
      setUser: (user) => set({ user, isAuthenticated: !user.isGuest }),
      
      logout: () => set({
        user: null,
        isAuthenticated: false,
        reflections: [],
        feedback: [],
        streak: {
          currentStreak: 0,
          longestStreak: 0,
          lastReflectionDate: null,
          reflectionDates: [],
        },
      }),
      
      completeOnboarding: () => set({ isOnboarded: true }),
      
      updateUserName: (name) => set((state) => ({
        user: state.user ? { ...state.user, name } : null,
      })),
      
      // Reflection Actions
      addReflection: (reflection) => {
        const newReflection: Reflection = {
          ...reflection,
          id: generateId(),
          createdAt: new Date().toISOString(),
        };
        
        set((state) => ({
          reflections: [newReflection, ...state.reflections],
        }));
        
        // Update streak after adding reflection
        get().updateStreak();
        get().checkBadgeRequirements();
      },
      
      updateReflection: (id, updates) => set((state) => ({
        reflections: state.reflections.map((r) =>
          r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r
        ),
      })),
      
      deleteReflection: (id) => set((state) => {
        const updatedReflections = state.reflections.filter((r) => r.id !== id);
        return { reflections: updatedReflections };
      }),
      
      getReflection: (id) => get().reflections.find((r) => r.id === id),
      
      // Feedback Actions
      addFeedback: (feedback) => {
        const newFeedback: Feedback = {
          ...feedback,
          id: generateId(),
          isRead: false,
        };
        
        set((state) => ({
          feedback: [newFeedback, ...state.feedback],
        }));
        
        get().checkBadgeRequirements();
      },
      
      markFeedbackAsRead: (id) => set((state) => ({
        feedback: state.feedback.map((f) =>
          f.id === id ? { ...f, isRead: true } : f
        ),
      })),
      
      deleteFeedback: (id) => set((state) => ({
        feedback: state.feedback.filter((f) => f.id !== id),
      })),
      
      // Streak Actions
      updateStreak: () => {
        const { reflections } = get();
        const reflectionDates = reflections.map((r) => r.date);
        const { current, longest } = calculateStreak(reflectionDates);
        
        set({
          streak: {
            currentStreak: current,
            longestStreak: longest,
            lastReflectionDate: reflectionDates.length > 0 ? reflectionDates[0] : null,
            reflectionDates,
          },
        });
        
        get().checkBadgeRequirements();
      },
      
      // Badge Actions
      unlockBadge: (badgeId) => set((state) => ({
        badges: state.badges.map((badge) =>
          badge.id === badgeId && !badge.isUnlocked
            ? { ...badge, isUnlocked: true, unlockedAt: new Date().toISOString() }
            : badge
        ),
      })),
      
      checkBadgeRequirements: () => {
        const { reflections, feedback, streak, badges } = get();
        
        // First Reflection
        if (reflections.length >= 1 && !badges.find(b => b.id === 'first-reflection')?.isUnlocked) {
          get().unlockBadge('first-reflection');
        }
        
        // Ten Reflections
        if (reflections.length >= 10 && !badges.find(b => b.id === 'ten-reflections')?.isUnlocked) {
          get().unlockBadge('ten-reflections');
        }
        
        // First Feedback
        if (feedback.length >= 1 && !badges.find(b => b.id === 'first-feedback')?.isUnlocked) {
          get().unlockBadge('first-feedback');
        }
        
        // Week Streak
        if (streak.currentStreak >= 7 && !badges.find(b => b.id === 'week-streak')?.isUnlocked) {
          get().unlockBadge('week-streak');
        }
        
        // Month Streak
        if (streak.currentStreak >= 30 && !badges.find(b => b.id === 'month-streak')?.isUnlocked) {
          get().unlockBadge('month-streak');
        }
      },
      
      // Stats
      getStats: () => {
        const { reflections, feedback, streak, badges } = get();
        
        return {
          reflectionCount: reflections.length,
          feedbackCount: feedback.length,
          currentStreak: streak.currentStreak,
          badgesUnlocked: badges.filter(b => b.isUnlocked).length,
        };
      },
    }),
    {
      name: 'reflexa-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
