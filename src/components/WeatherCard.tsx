import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WeatherData } from '@/types';
import { COLORS } from '@/constants';
import SemaphoreIndicator from './SemaphoreIndicator';
import { calculateSemaphore } from '@/services/semaphore';

interface WeatherCardProps {
  weather: WeatherData;
  compact?: boolean;
}

export default function WeatherCard({ weather, compact = false }: WeatherCardProps) {
  const semaphoreResult = calculateSemaphore(weather);

  if (compact) {
    return (
      <View style={styles.compactCard}>
        <Text style={styles.compactTemp}>{Math.round(weather.temperature)}°C</Text>
        <Text style={styles.compactWind}>💨 {weather.windSpeed.toFixed(1)} km/h</Text>
        <Text style={styles.compactWave}>🌊 {weather.waveHeight.toFixed(1)} m</Text>
        <SemaphoreIndicator result={semaphoreResult} size="small" showLabel={false} />
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Weather Conditions</Text>
        <SemaphoreIndicator result={semaphoreResult} size="small" />
      </View>
      <View style={styles.grid}>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Temperature</Text>
          <Text style={styles.gridValue}>{weather.temperature.toFixed(1)}°C</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Wind</Text>
          <Text style={styles.gridValue}>{weather.windSpeed.toFixed(1)} km/h</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Wind Dir</Text>
          <Text style={styles.gridValue}>{weather.windDirection.toFixed(0)}°</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Wave Height</Text>
          <Text style={styles.gridValue}>{weather.waveHeight.toFixed(1)} m</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Precipitation</Text>
          <Text style={styles.gridValue}>{weather.precipitation.toFixed(1)} mm</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Humidity</Text>
          <Text style={styles.gridValue}>{weather.humidity.toFixed(0)}%</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  compactCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    width: '48%',
  },
  gridLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 4,
  },
  gridValue: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  compactTemp: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '700',
  },
  compactWind: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  compactWave: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
});
