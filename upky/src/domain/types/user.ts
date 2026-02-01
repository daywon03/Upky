/**
 * User Domain Types
 *
 * ARCHITECTURE: Domain types are pure TypeScript, no framework dependencies.
 * They represent the core business entities, not database schema.
 * This separation allows changing Supabase without touching business logic.
 */

// Core user identity from Supabase Auth
export interface User {
  id: string;
  email: string;
  createdAt: Date;
}

// Extended profile data stored in our database
export interface UserProfile {
  id: string;
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  level: number;
  createdAt: Date;
  updatedAt: Date;
}

// Authentication state for the app
export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  profile: UserProfile | null;
  error: string | null;
}

// TODO: Define validation schemas with Zod in src/data/schemas/userSchema.ts
