/**
 * User Store (Zustand)
 *
 * ARCHITECTURE: The store is an orchestrator, not a business logic layer.
 * - It holds state and exposes actions
 * - Actions delegate to repositories/usecases for actual logic
 * - This keeps the store thin and testable
 *
 * PATTERN: We use Zustand's simple API over Redux for MVP simplicity.
 * Migration to Redux Toolkit is straightforward if needed later.
 */

import { create } from 'zustand';
import { supabase } from '@/infra/supabase/client';
import type { User, UserProfile, AuthState } from '@/domain/types';

interface UserStore extends AuthState {
  // Actions
  initialize: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

export const useUserStore = create<UserStore>((set, get) => ({
  // Initial state
  isAuthenticated: false,
  isLoading: true, // Start loading until we check session
  user: null,
  profile: null,
  error: null,

  /**
   * Initialize auth state on app start.
   * Checks for existing session and subscribes to auth changes.
   */
  initialize: async () => {
    try {
      // Get current session
      const { data: { session }, error } = await supabase.auth.getSession();

      if (error) throw error;

      if (session?.user) {
        const user: User = {
          id: session.user.id,
          email: session.user.email ?? '',
          createdAt: new Date(session.user.created_at),
        };

        set({
          isAuthenticated: true,
          user,
          isLoading: false,
        });

        // TODO: Fetch user profile from database
      } else {
        set({ isLoading: false });
      }

      // Subscribe to auth state changes
      supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          const user: User = {
            id: session.user.id,
            email: session.user.email ?? '',
            createdAt: new Date(session.user.created_at),
          };
          set({ isAuthenticated: true, user, error: null });
        } else if (event === 'SIGNED_OUT') {
          set({ isAuthenticated: false, user: null, profile: null });
        }
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to initialize auth',
      });
    }
  },

  /**
   * Sign in with email and password.
   */
  signInWithEmail: async (email: string, password: string) => {
    set({ isLoading: true, error: null });

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      // Auth state change listener will update the store
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Sign in failed',
      });
    } finally {
      set({ isLoading: false });
    }
  },

  /**
   * Create a new account.
   * TODO: Create user profile in database after signup.
   */
  signUp: async (email: string, password: string, displayName: string) => {
    set({ isLoading: true, error: null });

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName },
        },
      });

      if (error) throw error;

      // TODO: Create user_profile record in database
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Sign up failed',
      });
    } finally {
      set({ isLoading: false });
    }
  },

  /**
   * Sign out the current user.
   * TODO: Clear any cached data (progress, etc.)
   */
  signOut: async () => {
    set({ isLoading: true, error: null });

    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      set({
        isAuthenticated: false,
        user: null,
        profile: null,
        isLoading: false,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Sign out failed',
      });
    }
  },

  /**
   * Clear any error messages.
   */
  clearError: () => set({ error: null }),
}));
