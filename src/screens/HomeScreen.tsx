import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { HomeScreenProps } from '../types';
import { Card } from '../components';
import { colors, spacing } from '../theme';

const MENU_OPTIONS = [
  { id: 'profile', label: 'My Profile', icon: '👤', desc: 'View and edit your profile', color: '#C2410C' },
  { id: 'orders', label: 'My Orders', icon: '📋', desc: 'Track your orders', color: '#D97706' },
  { id: 'bookings', label: 'Bookings', icon: '📅', desc: 'Manage your appointments', color: '#B45309' },
  { id: 'tailors', label: 'Find Tailors', icon: '✂️', desc: 'Browse tailors near you', color: '#9A3412' },
  { id: 'settings', label: 'Settings', icon: '⚙️', desc: 'App preferences', color: '#78716C' },
  { id: 'help', label: 'Help & Support', icon: '❓', desc: 'Get assistance', color: '#78716C' },
];

export function HomeScreen({ navigation }: HomeScreenProps) {
  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Hello! 👋</Text>
          <Text style={styles.title}>What would you like to do?</Text>
        </View>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.menuScroll}
        contentContainerStyle={styles.menuContent}
        showsVerticalScrollIndicator={false}
      >
        {MENU_OPTIONS.map((item) => (
          <Card
            key={item.id}
            onPress={() => {}}
            style={styles.menuCard}
            padding="md"
            variant="default"
          >
            <View style={styles.menuRow}>
              <View style={[styles.menuIcon, { backgroundColor: `${item.color}18` }]}>
                <Text style={styles.menuIconText}>{item.icon}</Text>
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuDesc}>{item.desc}</Text>
              </View>
              <View style={styles.arrowWrap}>
                <Text style={styles.menuArrow}>→</Text>
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginHorizontal: spacing.md,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  headerContent: {},
  greeting: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.3,
  },
  logoutButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 10,
    backgroundColor: colors.backgroundWarm,
  },
  logoutText: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: '700',
  },
  menuScroll: { flex: 1 },
  menuContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  menuCard: {
    marginBottom: spacing.md,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  menuIconText: { fontSize: 24 },
  menuText: { flex: 1 },
  menuLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
  menuDesc: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
    fontWeight: '500',
  },
  arrowWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.backgroundWarm,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  menuArrow: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '700',
  },
});
