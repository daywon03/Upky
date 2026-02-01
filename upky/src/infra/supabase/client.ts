/**
 * Supabase Client Configuration
 *
 * ARCHITECTURE: Singleton pattern - one client instance for the entire app.
 * This ensures consistent auth state and connection pooling.
 *
 * SECURITY:
 * - Uses SecureStore for token storage (encrypted, not accessible to other apps)
 * - AsyncStorage is NOT secure on mobile - tokens could be extracted
 * - The anon key is public and safe to embed - RLS policies protect data
 */

import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { env } from '@/infra/config/env';

// Secure storage adapter for auth tokens
// SECURITY: Tokens are stored encrypted in the device's secure enclave
const secureStoreAdapter = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      // SecureStore can fail on web or in certain environments
      console.warn('SecureStore not available, falling back to memory');
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch {
      console.warn('SecureStore not available for setItem');
    }
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch {
      console.warn('SecureStore not available for removeItem');
    }
  },
};

// Create the Supabase client singleton
export const supabase = createClient(env.supabaseUrl, env.supabaseAnonKey, {
  auth: {
    storage: secureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false, // Not needed for mobile
  },
});

// Export type for use in repositories
export type SupabaseClient = typeof supabase;
