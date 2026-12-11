export type SemaphoreColor = 'green' | 'yellow' | 'red' | 'unknown';

export interface CoastalZone {
  id: string;
  name: string;
  province?: string;
  country: string;
  latitude: number;
  longitude: number;
  boundingBox: [number, number, number, number];
}

export interface SemaphoreResult {
  color: SemaphoreColor;
  message: string;
  detailedReasons: string[];
  factors: {
    waveHeight: number;
    windSpeed: number;
    windGusts: number;
    windDirection: number;
    landWindDetected: boolean;
    wavePeriod: number;
    waveDirectionVsCoast: number;
  };
  confidence: number;
}

export type AppMode = 'spain' | 'italy';
export type AppLanguage = 'es' | 'it';

export interface AppSettings {
  language: AppLanguage;
  mode: AppMode;
  unitSystem: 'metric' | 'imperial';
  notificationsEnabled: boolean;
}

export interface UseLocationReturn {
  location: { latitude: number; longitude: number } | null;
  nearestZone: CoastalZone | null;
  loading: boolean;
}
