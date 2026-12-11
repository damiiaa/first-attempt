import { SemaphoreColor } from '@/types';

export const COLORS = {
  primary: '#0EA5E9',
  secondary: '#6366F1',
  background: '#0F172A',
  surface: '#1E293B',
  surfaceLight: '#334155',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  border: '#334155',
  green: '#22C55E',
  amber: '#F59E0B',
  red: '#EF4444',
  black: '#1E293B',
  white: '#FFFFFF',
} as const;

export const SEMAPHORE_COLORS: Record<SemaphoreColor, string> = {
  green: '#22C55E',
  amber: '#F59E0B',
  red: '#EF4444',
  black: '#1E293B',
};

export const SEMAPHORE_LABELS: Record<SemaphoreColor, string> = {
  green: 'Condicions optimes',
  amber: 'Condicions moderades',
  red: 'Condicions perilloses',
  black: 'Condicions extremes',
};

export const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast';

export const ZOOM_LEVELS = {
  MIN: 6,
  MAX: 16,
  DEFAULT: 10,
  ZONE: 12,
} as const;

export const WIND_THRESHOLD = {
  GREEN_MAX: 15,
  AMBER_MAX: 25,
  RED_MAX: 35,
} as const;

export const WAVE_THRESHOLD = {
  GREEN_MAX: 1.0,
  AMBER_MAX: 2.0,
  RED_MAX: 3.0,
} as const;

export const DEPARTURE_DEFAULT_DURATION = 120;
export const DEPARTURE_DEFAULT_DIFFICULTY: 'easy' | 'medium' | 'hard' = 'medium';
