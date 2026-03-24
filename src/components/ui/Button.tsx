import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing, radius } from '../../theme/spacing';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  style,
  textStyle,
}: ButtonProps) {
  
  const getVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'primary': return { backgroundColor: colors.brandGreen };
      case 'secondary': return { backgroundColor: colors.gray200 };
      case 'outline': return { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.gray300 };
      case 'ghost': return { backgroundColor: 'transparent' };
      default: return { backgroundColor: colors.brandGreen };
    }
  };

  const getVariantTextStyle = (): TextStyle => {
    switch (variant) {
      case 'primary': return { color: colors.bgWhite, fontWeight: '600' };
      case 'secondary': return { color: colors.gray900, fontWeight: '600' };
      case 'outline': return { color: colors.gray700, fontWeight: '600' };
      case 'ghost': return { color: colors.brandGreen, fontWeight: '600' };
      default: return { color: colors.bgWhite, fontWeight: '600' };
    }
  };

  const getSizeStyle = (): ViewStyle => {
    switch (size) {
      case 'sm': return { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, height: 36 };
      case 'lg': return { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl, height: 56 };
      case 'md':
      default: return { paddingVertical: spacing.md, paddingHorizontal: spacing.lg, height: 48 };
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        getVariantStyle(),
        getSizeStyle(),
        fullWidth && { width: '100%' },
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? colors.bgWhite : colors.brandGreen} />
      ) : (
        <Text style={[styles.text, getVariantTextStyle(), textStyle]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  text: {
    fontSize: 16,
  },
});
