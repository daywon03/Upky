/**
 * Lesson Domain Types
 *
 * A Lesson is a single learning unit within a Module.
 * Each lesson contains theory content and multiple Exercises.
 */

export interface Lesson {
  id: string;
  moduleId: string;
  slug: string;
  title: string;
  description: string;
  order: number; // Order within the module
  xpReward: number; // XP earned on completion
  estimatedMinutes: number;
  theoryContent: string; // Markdown content for theory
  totalExercises: number;
  isLocked: boolean;
  createdAt: Date;
}

// Lesson state for a specific user
export interface LessonProgress {
  lessonId: string;
  userId: string;
  isCompleted: boolean;
  exercisesCompleted: number;
  bestScore: number; // Percentage
  lastAttemptAt: Date | null;
}

// TODO: Add spaced repetition data for lesson review
