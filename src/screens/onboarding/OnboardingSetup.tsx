import React from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/ui/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';

export function OnboardingSetup({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Company Setup</Text>
          <Text style={styles.description}>
            Let's customize GreenLedger to your organization.
          </Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Company Name</Text>
            <TextInput 
              style={styles.input} 
              placeholder="e.g. Nexora BV"
              placeholderTextColor={colors.gray400}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Industry (NACE Code)</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Select Industry"
              placeholderTextColor={colors.gray400}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Number of Employees</Text>
            <TextInput 
              style={styles.input} 
              placeholder="e.g. 250"
              keyboardType="number-pad"
              placeholderTextColor={colors.gray400}
            />
          </View>
        </View>
        
        <View style={styles.footer}>
          <View style={styles.dots}>
            <View style={styles.dot} />
            <View style={[styles.dot, styles.activeDot]} />
          </View>
          <Button 
            title="Complete Setup" 
            onPress={() => navigation.replace('MainTabs')} 
            fullWidth 
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgWhite,
  },
  content: {
    flex: 1,
    padding: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: 16,
    color: colors.gray600,
    marginBottom: spacing['2xl'],
  },
  formGroup: {
    marginBottom: spacing.xl,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.gray700,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.gray50,
    borderWidth: 1,
    borderColor: colors.gray300,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: 16,
    color: colors.gray900,
  },
  footer: {
    padding: spacing.xl,
    paddingBottom: spacing['2xl'],
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.gray300,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: colors.brandGreen,
    width: 24,
  },
});
