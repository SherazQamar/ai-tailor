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
      <View style={styles.headerBand} />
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
          <Text style={styles.badge}>Get Started</Text>
          <Text style={styles.title}>Create your account</Text>
          <Text style={styles.subtitle}>Choose how you want to join our community</Text>
        </View>

        <View style={styles.options}>
          <Card
            onPress={() => navigation.navigate('SignupTailor')}
            style={styles.optionCard}
            padding="lg"
            variant="elevated"
          >
            <View style={[styles.iconCircle, styles.tailorIcon]}>
              <Text style={styles.iconText}>✂️</Text>
            </View>
            <Text style={styles.optionTitle}>Sign up as Tailor</Text>
            <Text style={styles.optionDesc}>
              Offer your tailoring services and grow your business
            </Text>
            <Text style={styles.optionCta}>Get started →</Text>
          </Card>

          <Card
            onPress={() => navigation.navigate('SignupUser')}
            style={[styles.optionCard, { marginTop: spacing.md }]}
            padding="lg"
            variant="elevated"
          >
            <View style={[styles.iconCircle, styles.userIcon]}>
              <Text style={styles.iconText}>👤</Text>
            </View>
            <Text style={styles.optionTitle}>Sign up as User</Text>
            <Text style={styles.optionDesc}>
              Find skilled tailors and get your clothes tailored perfectly
            </Text>
            <Text style={styles.optionCta}>Get started →</Text>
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
  headerBand: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: spacing.lg,
    padding: spacing.xs,
  },
  backText: {
    fontSize: 16,
    color: colors.surface,
    fontWeight: '600',
  },
  header: { marginBottom: spacing.xl },
  badge: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
    backgroundColor: colors.backgroundWarm,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 6,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  options: {},
  optionCard: {
    marginBottom: spacing.md,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  tailorIcon: { backgroundColor: 'rgba(194, 65, 12, 0.12)' },
  userIcon: { backgroundColor: 'rgba(120, 113, 108, 0.15)' },
  iconText: { fontSize: 30 },
  optionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  optionDesc: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  optionCta: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xl,
    paddingVertical: spacing.lg,
  },
  footerText: { fontSize: 15, color: colors.textSecondary },
  link: { fontSize: 15, fontWeight: '700', color: colors.primary },
});
