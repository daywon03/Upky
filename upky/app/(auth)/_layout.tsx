/**
 * Auth Group Layout
 *
 * This layout wraps all authentication screens (login, register, etc.)
 * Users who are already authenticated shouldn't see these screens.
 */

import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Stack.Screen name="login" />
    </Stack>
  );
}
