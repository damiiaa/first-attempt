import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { SemaphoreColor } from '@/types';
import { SEMAPHORE_COLORS, COLORS } from '@/constants';

interface SafetyButtonProps {
  color: SemaphoreColor;
  onPress: () => void;
  label: string;
  disabled?: boolean;
}

export default function SafetyButton({ color, onPress, label, disabled = false }: SafetyButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: SEMAPHORE_COLORS[color] }, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
