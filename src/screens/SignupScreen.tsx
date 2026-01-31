import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { SignupScreenProps } from '../types';
import { Card } from '../components';
import { colors, spacing } from '../theme';

export function SignupScreen({ navigation }: SignupScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>Choose how you want to join</Text>
        </View>

        <View style={styles.options}>
          <Card
            onPress={() => navigation.navigate('SignupTailor')}
            style={styles.optionCard}
            padding="lg"
          >
            <View style={[styles.iconCircle, styles.tailorIcon]}>
              <Text style={styles.iconText}>✂️</Text>
            </View>
            <Text style={styles.optionTitle}>Sign up as Tailor</Text>
            <Text style={styles.optionDesc}>
              Offer your tailoring services to customers
            </Text>
          </Card>

          <Card
            onPress={() => navigation.navigate('SignupUser')}
            style={styles.optionCard}
            padding="lg"
          >
            <View style={[styles.iconCircle, styles.userIcon]}>
              <Text style={styles.iconText}>👤</Text>
            </View>
            <Text style={styles.optionTitle}>Sign up as User</Text>
            <Text style={styles.optionDesc}>
              Find tailors and get your clothes tailored
            </Text>
          </Card>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.7}
          >
            <Text style={styles.link}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: spacing.lg,
  },
  backText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
  header: { marginBottom: spacing.xl },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  options: { gap: spacing.md },
  optionCard: {
    marginBottom: spacing.md,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  tailorIcon: { backgroundColor: 'rgba(15, 118, 110, 0.12)' },
  userIcon: { backgroundColor: 'rgba(100, 116, 139, 0.15)' },
  iconText: { fontSize: 28 },
  optionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  optionDesc: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  footerText: { fontSize: 15, color: colors.textSecondary },
  link: { fontSize: 15, fontWeight: '600', color: colors.primary },
});
