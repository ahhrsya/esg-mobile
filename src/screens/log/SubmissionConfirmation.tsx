import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../../components/ui/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

export function SubmissionConfirmation({ navigation, route }: any) {
  const [showCheck, setShowCheck] = useState(false);
  const added = route.params?.added || 0;

  useEffect(() => {
    const timer = setTimeout(() => setShowCheck(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {showCheck && (
          <View style={styles.iconCircle}>
            <Ionicons name="checkmark" size={64} color={colors.bgWhite} />
          </View>
        )}
        
        <Text style={styles.title}>Entry Saved!</Text>
        
        <Text style={styles.description}>
          This adds <Text style={styles.highlight}>{added} tCO2e</Text> to your footprint
        </Text>
        
        <View style={styles.statsCard}>
          <Text style={styles.statsLabel}>Monthly total is now</Text>
          <Text style={styles.statsValue}>18.6 tCO2e</Text>
          <Text style={styles.statsCompare}>(+15% vs last month)</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Button 
          title="Log Another" 
          variant="outline"
          onPress={() => navigation.goBack()} 
          style={{ marginBottom: spacing.md }}
          fullWidth 
        />
        <Button 
          title="Back to Home" 
          onPress={() => navigation.navigate('Home')} 
          fullWidth 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgWhite,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.brandGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing['2xl'],
    shadowColor: colors.brandGreen,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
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
    marginBottom: spacing['2xl'],
    textAlign: 'center',
  },
  highlight: {
    fontWeight: '700',
    color: colors.gray900,
  },
  statsCard: {
    backgroundColor: colors.bgNature,
    padding: spacing.xl,
    borderRadius: radius.lg,
    alignItems: 'center',
    width: '100%',
  },
  statsLabel: {
    fontSize: 14,
    color: colors.gray600,
    marginBottom: spacing.xs,
  },
  statsValue: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.brandGreen,
    fontFamily: 'monospace',
    marginBottom: spacing.xs,
  },
  statsCompare: {
    fontSize: 14,
    color: colors.gray500,
    fontStyle: 'italic',
  },
  footer: {
    padding: spacing.xl,
    paddingBottom: 48,
  },
});
