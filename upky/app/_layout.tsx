/**
 * Root Layout
 *
 * ARCHITECTURE: This is the top-level layout for the entire app.
 * It wraps all screens and provides:
 * - Global providers (theme, auth, etc.)
 * - Auth state initialization
 * - Root navigation structure
 */

import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useUserStore } from '@/store/userStore';

export default function RootLayout() {
  const initialize = useUserStore((state) => state.initialize);

  // Initialize auth state on app start
  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
      </Stack>
    </>
  );
}
