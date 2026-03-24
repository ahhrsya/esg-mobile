import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/ui/Button';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export function OnboardingWhy({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image 
          source={require('../../../assets/onboarding_hero.png')} 
          style={styles.imagePlaceholder} 
          resizeMode="cover"
        />
        <Text style={styles.title}>Measure. Reduce. Report.</Text>
        <Text style={styles.description}>
          Enterprise-grade carbon accounting and ESG reporting, built for European companies. 
          Start understanding your environmental impact today.
        </Text>
      </View>
      <View style={styles.footer}>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
        </View>
        <Button 
          title="Next" 
          onPress={() => navigation.navigate('OnboardingSetup')} 
          fullWidth 
        />
      </View>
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
    justifyContent: 'center',
  },
  imagePlaceholder: {
    width: '100%',
    height: 300,
    backgroundColor: colors.bgNature,
    borderRadius: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: 16,
    color: colors.gray600,
    lineHeight: 24,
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
