/**
 * Progress Domain Types
 *
 * Tracks user progression through the app: XP, streaks, achievements.
 * This is the core "gamification" layer.
 */

// Overall user progress summary
export interface UserProgress {
  userId: string;
  totalXp: number;
  level: number;
  xpToNextLevel: number;
  currentStreak: number; // Days in a row
  longestStreak: number;
  lastActivityDate: Date | null;
  modulesCompleted: number;
  lessonsCompleted: number;
  exercisesCompleted: number;
  averageScore: number; // Percentage
}

// Daily streak tracking
export interface Streak {
  userId: string;
  date: string; // ISO date string (YYYY-MM-DD)
  xpEarned: number;
  lessonsCompleted: number;
  exercisesCompleted: number;
}

// Achievement/Badge system
export interface Achievement {
  id: string;
  slug: string;
  title: string;
  description: string;
  iconName: string;
  xpReward: number;
  requirement: AchievementRequirement;
}

export interface AchievementRequirement {
  type: 'xp' | 'streak' | 'lessons' | 'exercises' | 'module';
  threshold: number; // e.g., 1000 XP, 7 days streak
  moduleId?: string; // For module-specific achievements
}

export interface UserAchievement {
  achievementId: string;
  userId: string;
  unlockedAt: Date;
}

// TODO: Add leaderboard types for social features
