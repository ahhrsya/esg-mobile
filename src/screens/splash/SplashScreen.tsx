import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

export function SplashScreen({ navigation }: any) {
  useEffect(() => {
    // Simulate loading and auth check
    const timer = setTimeout(() => {
      navigation.replace('OnboardingWhy');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="leaf" size={64} color={colors.brandGreen} />
        <Text style={styles.title}>GreenLedger</Text>
        <Text style={styles.loading}>···</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgNature,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: colors.gray900,
    marginTop: 16,
  },
  loading: {
    fontSize: 24,
    color: colors.gray600,
    marginTop: 8,
    letterSpacing: 2,
  },
});
