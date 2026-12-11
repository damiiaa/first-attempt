import { COLORS } from '@/constants';

export const theme = {
  dark: {
    background: COLORS.background,
    surface: COLORS.surface,
    surfaceLight: COLORS.surfaceLight,
    text: COLORS.text,
    textSecondary: COLORS.textSecondary,
    border: COLORS.border,
    primary: COLORS.primary,
    secondary: COLORS.secondary,
    green: COLORS.green,
    amber: COLORS.amber,
    red: COLORS.red,
  },
  light: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceLight: '#E2E8F0',
    text: '#0F172A',
    textSecondary: '#475569',
    border: '#CBD5E1',
    primary: COLORS.primary,
    secondary: COLORS.secondary,
    green: COLORS.green,
    amber: COLORS.amber,
    red: COLORS.red,
  },
} as const;

export type ThemeType = keyof typeof theme;

export const getThemeColors = (themeType: ThemeType) => theme[themeType];
