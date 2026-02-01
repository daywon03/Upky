/**
 * Exercise Domain Types
 *
 * An Exercise is a single question/challenge within a Lesson.
 * Multiple exercise types are supported for variety (like Duolingo).
 */

// Supported exercise types
export type ExerciseType =
  | 'multiple_choice' // Select one correct answer
  | 'true_false' // True/False question
  | 'fill_blank' // Fill in the blank
  | 'match_pairs' // Match items from two columns
  | 'order_items'; // Put items in correct order

export interface Exercise {
  id: string;
  lessonId: string;
  type: ExerciseType;
  order: number;
  question: string;
  explanation: string; // Shown after answering
  xpReward: number;
  options: ExerciseOption[];
  correctAnswer: string | string[]; // Depends on type
}

export interface ExerciseOption {
  id: string;
  text: string;
  isCorrect?: boolean; // Only used server-side for validation
}

// User's answer to an exercise
export interface ExerciseAnswer {
  exerciseId: string;
  userId: string;
  answer: string | string[];
  isCorrect: boolean;
  xpEarned: number;
  answeredAt: Date;
}

// TODO: Add hint system and partial credit for some exercise types
