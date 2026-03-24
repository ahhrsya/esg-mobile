import React from 'react';
import { View, Text, ScrollView, StyleSheet, Platform, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { Button } from '../../components/ui/Button';

export function HomeScreen({ navigation }: any) {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="leaf" size={24} color={colors.brandGreen} />
          <Text style={styles.headerTitle}>GreenLedger</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={24} color={colors.gray700} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.brandGreen]} />
        }
      >
        {/* Summary Card */}
        <View style={styles.card}>
          <Text style={styles.cardHeader}>Total Carbon Footprint</Text>
          <View style={styles.totalRow}>
            <Text style={styles.metricLarge}>2,840</Text>
            <Text style={styles.unit}>tCO2e/year</Text>
          </View>
          <View style={styles.trendRow}>
            <Ionicons name="trending-down" size={16} color={colors.brandGreen} />
            <Text style={styles.trendText}>-15% vs last year</Text>
          </View>
        </View>

        {/* Scope Breakdown (Placeholder for Donut Chart) */}
        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <Text style={styles.cardTitle}>Scope Breakdown</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.gray400} />
          </View>
          <View style={styles.chartPlaceholder}>
            <View style={styles.donutPlaceholder} />
          </View>
          <View style={styles.legendContainer}>
            <LegendItem color={colors.scope1} label="Scope 1" value="412" pct="14%" />
            <LegendItem color={colors.scope2} label="Scope 2" value="1,065" pct="38%" />
            <LegendItem color={colors.scope3} label="Scope 3" value="1,363" pct="48%" />
          </View>
        </View>

        {/* Reduction Targets */}
        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <Text style={styles.cardTitle}>Reduction Progress</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.gray400} />
          </View>
          <Text style={styles.targetName}>50% by 2030</Text>
          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
          <Text style={styles.targetStatus}>892 tCO2e to go</Text>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <ActionButton icon="add-circle" label="Log Entry" onPress={() => navigation.navigate('Log')} />
          <ActionButton icon="analytics" label="Reports" onPress={() => {}} />
          <ActionButton icon="leaf" label="Offsets" onPress={() => navigation.navigate('Offsets')} />
          <ActionButton icon="target" label="Targets" onPress={() => navigation.navigate('Targets')} />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const LegendItem = ({ color, label, value, pct }: any) => (
  <View style={styles.legendItem}>
    <View style={styles.legendLeft}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.legendLabel}>{label}</Text>
    </View>
    <Text style={styles.legendValue}>{value} <Text style={{ color: colors.gray400 }}>({pct})</Text></Text>
  </View>
);

const ActionButton = ({ icon, label, onPress }: any) => (
  <TouchableOpacity style={styles.actionButton} onPress={onPress}>
    <View style={styles.actionIcon}>
      <Ionicons name={icon} size={24} color={colors.brandGreen} />
    </View>
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    backgroundColor: colors.bgWhite,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.gray900,
    marginLeft: spacing.xs,
  },
  headerRight: {
    flexDirection: 'row',
  },
  iconBtn: {
    padding: spacing.xs,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 100, // padding for FAB tab
  },
  card: {
    backgroundColor: colors.bgWhite,
    borderRadius: radius.lg,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  cardHeader: {
    fontSize: 14,
    color: colors.gray600,
    fontWeight: '500',
    marginBottom: spacing.sm,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: spacing.sm,
  },
  metricLarge: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.brandGreen,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  unit: {
    fontSize: 14,
    color: colors.gray600,
    marginLeft: spacing.sm,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    color: colors.brandGreen,
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray900,
  },
  chartPlaceholder: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  donutPlaceholder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 20,
    borderColor: colors.gray200,
    borderLeftColor: colors.scope1,
    borderTopColor: colors.scope2,
    borderRightColor: colors.scope3,
    borderBottomColor: colors.scope3,
  },
  legendContainer: {
    marginTop: spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  legendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.sm,
  },
  legendLabel: {
    fontSize: 14,
    color: colors.gray700,
  },
  legendValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray900,
  },
  targetName: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.gray900,
    marginBottom: spacing.md,
  },
  progressTrack: {
    height: 12,
    backgroundColor: colors.gray200,
    borderRadius: radius.full,
    marginBottom: spacing.sm,
  },
  progressFill: {
    width: '60%',
    height: '100%',
    backgroundColor: colors.brandGreen,
    borderRadius: radius.full,
  },
  targetStatus: {
    fontSize: 12,
    color: colors.gray600,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray900,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    backgroundColor: colors.bgWhite,
    padding: spacing.md,
    borderRadius: radius.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.bgNature,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.gray700,
  },
});
