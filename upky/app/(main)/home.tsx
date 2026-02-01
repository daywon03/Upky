/**
 * Home Screen (Placeholder)
 *
 * This will become the main learning dashboard.
 * For now, it just shows a welcome message and logout button.
 *
 * TODO: Replace with module grid, progress bar, streak indicator
 */

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useUserStore } from '@/store/userStore';

export default function HomeScreen() {
  const { user, signOut, isLoading } = useUserStore();

  const handleLogout = async () => {
    await signOut();
    // Navigation will be handled automatically by the index route
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.welcome}>Bienvenue sur UPKY ! 🎉</Text>
        <Text style={styles.email}>{user?.email}</Text>

        <View style={styles.placeholder}>
          <Text style={styles.placeholderTitle}>Prochaines étapes</Text>
          <Text style={styles.placeholderItem}>📚 Modules de cours</Text>
          <Text style={styles.placeholderItem}>🔥 Indicateur de streak</Text>
          <Text style={styles.placeholderItem}>⭐ Barre de progression XP</Text>
          <Text style={styles.placeholderItem}>🏆 Achievements</Text>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          disabled={isLoading}
        >
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcome: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
  },
  email: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
  },
  placeholder: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 16,
    marginTop: 32,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  placeholderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 16,
  },
  placeholderItem: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  logoutButton: {
    marginTop: 32,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  logoutText: {
    color: '#6B7280',
    fontSize: 14,
  },
});
