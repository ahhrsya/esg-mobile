import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';

const categories = [
  { id: 'Energy', icon: 'flash', label: 'Energy', color: colors.scope2, bg: '#FEF3C7', route: 'EnergyForm' },
  { id: 'Travel', icon: 'airplane', label: 'Travel', color: colors.scope3, bg: '#DBEAFE', route: 'TravelForm' },
  { id: 'Waste', icon: 'trash', label: 'Waste', color: colors.gray600, bg: colors.gray200, route: 'WasteForm' },
  { id: 'Supply', icon: 'business', label: 'Supply Chain', color: colors.scope1, bg: '#FEE2E2', route: 'TargetDetail' }, // placeholder
  { id: 'Custom', icon: 'add-circle', label: 'Custom', color: colors.brandGreen, bg: colors.bgNature, route: 'TargetDetail' }, // placeholder
];

export function CategorySelector({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Quick Log</Text>
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>What would you like to log today?</Text>
        
        <View style={styles.list}>
          {categories.map((cat) => (
            <TouchableOpacity 
              key={cat.id} 
              style={[styles.categoryBtn, { borderLeftColor: cat.color }]}
              onPress={() => navigation.navigate(cat.route)}
              activeOpacity={0.8}
            >
              <View style={[styles.iconBox, { backgroundColor: cat.bg }]}>
                <Ionicons name={cat.icon as any} size={24} color={cat.color} />
              </View>
              <Text style={styles.categoryLabel}>{cat.label}</Text>
              <Ionicons name="chevron-forward" size={20} color={colors.gray400} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray50,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    backgroundColor: colors.bgWhite,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray900,
  },
  content: {
    padding: spacing.xl,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: spacing['2xl'],
    marginTop: spacing.md,
  },
  list: {
    gap: spacing.md,
  },
  categoryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgWhite,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  categoryLabel: {
    flex: 1,
    fontSize: 18,
    fontWeight: '500',
    color: colors.gray900,
  },
});
