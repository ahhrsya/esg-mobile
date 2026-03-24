import React from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/ui/Button';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';
import { Ionicons } from '@expo/vector-icons';

export function TravelForm({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color={colors.gray900} onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>Log Travel</Text>
        <Ionicons name="close" size={24} color={colors.gray900} onPress={() => navigation.navigate('Home')} />
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Flight Distance</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Select Distance Preset"
            value="Domestic (Short-haul)"
          />
          <Text style={styles.helpText}>Applies standard EU domestic flight factor</Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Car Travel</Text>
          <View style={styles.inputRow}>
            <TextInput 
              style={[styles.input, { flex: 1 }]} 
              placeholder="0"
              keyboardType="decimal-pad"
            />
            <View style={styles.unitBadge}>
              <Text style={styles.unitText}>km</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.formGroup}>
          <Text style={styles.label}>Fuel Type</Text>
          <TextInput 
            style={styles.input} 
            value="EV (Electric Vehicle)"
          />
        </View>

        {/* Live Preview */}
        <View style={styles.previewCard}>
          <Text style={styles.previewLabel}>Estimated Footprint</Text>
          <View style={styles.previewRow}>
            <Text style={styles.previewValue}>0.12</Text>
            <Text style={styles.previewUnit}>tCO2e</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button 
          title="Save Entry" 
          onPress={() => navigation.navigate('SubmissionConfirmation', { added: 0.12 })} 
          fullWidth 
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ // Copied from EnergyForm minus unused
  container: { flex: 1, backgroundColor: colors.bgWhite },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.gray200 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: colors.gray900 },
  content: { padding: spacing.xl },
  formGroup: { marginBottom: spacing.xl },
  label: { fontSize: 14, fontWeight: '500', color: colors.gray700, marginBottom: spacing.sm },
  input: { backgroundColor: colors.gray50, borderWidth: 1, borderColor: colors.gray300, borderRadius: radius.md, padding: spacing.md, fontSize: 16, color: colors.gray900 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  unitBadge: { backgroundColor: colors.gray200, paddingHorizontal: spacing.md, height: 50, justifyContent: 'center', borderTopRightRadius: radius.md, borderBottomRightRadius: radius.md, borderWidth: 1, borderLeftWidth: 0, borderColor: colors.gray300, marginLeft: -radius.md },
  unitText: { fontSize: 16, fontWeight: '500', color: colors.gray700 },
  helpText: { fontSize: 12, color: colors.gray500, marginTop: spacing.xs, fontStyle: 'italic' },
  previewCard: { backgroundColor: '#eff6ff', padding: spacing.xl, borderRadius: radius.lg, alignItems: 'center', marginTop: spacing.md, borderWidth: 1, borderColor: '#bfdbfe' },
  previewLabel: { fontSize: 14, color: colors.gray700, marginBottom: spacing.xs },
  previewRow: { flexDirection: 'row', alignItems: 'baseline' },
  previewValue: { fontSize: 36, fontWeight: '700', color: colors.scope3, fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
  previewUnit: { fontSize: 16, color: colors.gray700, marginLeft: spacing.sm },
  footer: { padding: spacing.xl, paddingBottom: Platform.OS === 'ios' ? spacing['3xl'] : spacing.xl, borderTopWidth: 1, borderTopColor: colors.gray200 },
});
