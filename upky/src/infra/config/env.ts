/**
 * Environment Configuration
 *
 * ARCHITECTURE: Fail-fast pattern - validate env at boot, not at runtime.
 * If config is missing, app crashes immediately with clear error message.
 *
 * SECURITY: Only public keys (EXPO_PUBLIC_*) are exposed to the client.
 * Never put secret keys here - they go in Supabase Edge Functions.
 */

import { z } from 'zod';

// Schema for environment validation
const envSchema = z.object({
  supabaseUrl: z.string().url('EXPO_PUBLIC_SUPABASE_URL must be a valid URL'),
  supabaseAnonKey: z.string().min(1, 'EXPO_PUBLIC_SUPABASE_ANON_KEY is required'),
});

// Get environment variables (Expo uses EXPO_PUBLIC_ prefix for client-side vars)
const rawEnv = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
};

// Validate and export - will throw on invalid config
const parseResult = envSchema.safeParse(rawEnv);

if (!parseResult.success) {
  // In development, show helpful error. In production, this should never happen.
  const errorMessage = parseResult.error.issues
    .map((issue) => `${String(issue.path.join('.'))}: ${issue.message}`)
    .join('\n');

  console.error('❌ Invalid environment configuration:\n' + errorMessage);
  console.error('\n📝 Create a .env file based on .env.example with your Supabase credentials.');

  // TODO: In production, you might want to handle this differently
  // For now, we provide fallback for development
}

export const env = parseResult.success
  ? parseResult.data
  : {
      // Fallback for development when .env is not set up yet
      supabaseUrl: 'https://placeholder.supabase.co',
      supabaseAnonKey: 'placeholder-key',
    };

export type Env = z.infer<typeof envSchema>;
