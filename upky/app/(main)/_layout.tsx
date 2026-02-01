/**
 * Main Group Layout
 *
 * This layout wraps all authenticated screens.
 * Only accessible when user is logged in.
 *
 * TODO: Add tab navigation for main app sections
 */

import { Stack } from 'expo-router';

export default function MainLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#6366F1',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="home"
        options={{
          title: 'UPKY',
        }}
      />
    </Stack>
  );
}
