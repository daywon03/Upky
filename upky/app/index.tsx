/**
 * Index Route - Entry Point
 *
 * ARCHITECTURE: This screen redirects based on auth state.
 * It's a "routing guard" pattern - never displays content itself.
 *
 * PATTERN: We check auth state and redirect immediately.
 * In a production app, you might show a splash screen while loading.
 */

import { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useUserStore } from '@/store/userStore';

export default function Index() {
  const { isLoading, isAuthenticated } = useUserStore();

  // Show loading indicator while checking auth state
  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#6366F1" />
      </View>
    );
  }

  // Redirect based on auth state
  if (isAuthenticated) {
    return <Redirect href="/(main)/home" />;
  }

  return <Redirect href="/(auth)/login" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});
