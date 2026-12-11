import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SemaphoreResult, SemaphoreColor } from '@/types';
import { SEMAPHORE_COLORS } from '@/constants';

interface SemaphoreIndicatorProps {
  result: SemaphoreResult;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

const sizeMap = {
  small: { dotSize: 20, fontSize: 12, padding: 8 },
  medium: { dotSize: 36, fontSize: 14, padding: 12 },
  large: { dotSize: 52, fontSize: 18, padding: 16 },
} as const;

export default function SemaphoreIndicator({
  result,
  size = 'medium',
  showLabel = true,
}: SemaphoreIndicatorProps) {
  const config = sizeMap[size];
  const color = SEMAPHORE_COLORS[result.color];

  return (
    <View style={[styles.container, { padding: config.padding }]}>
      <View style={[styles.dot, { backgroundColor: color, width: config.dotSize, height: config.dotSize, borderRadius: config.dotSize / 2 }]} />
      {showLabel && (
        <Text style={[styles.label, { fontSize: config.fontSize, color }]}>
          {result.label}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    marginRight: 8,
  },
  label: {
    fontWeight: '600',
  },
});
