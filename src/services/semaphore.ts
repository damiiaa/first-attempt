import { SemaphoreColor, SemaphoreResult } from '@/types';

export function getZoneColor(color: SemaphoreColor): string {
  switch (color) {
    case 'green': return '#22C55E';
    case 'yellow': return '#F59E0B';
    case 'red': return '#EF4444';
    default: return '#94A3B8';
  }
}

export function getSemaphoreLabel(color: SemaphoreColor): string {
  switch (color) {
    case 'green': return 'Verd';
    case 'yellow': return 'Groc';
    case 'red': return 'Vermell';
    default: return 'Sense dades';
  }
}

export function calculateSemaphore(): SemaphoreResult {
  return {
    color: 'green',
    message: 'El mar està per tabla!',
    detailedReasons: ['Condicions bones'],
    factors: { waveHeight: 0.3, windSpeed: 10, windGusts: 15, windDirection: 180, landWindDetected: false, wavePeriod: 6, waveDirectionVsCoast: 30 },
    confidence: 80,
  };
}

export function getSemaphoreForZone(zoneId: string): SemaphoreResult {
  return calculateSemaphore();
}
