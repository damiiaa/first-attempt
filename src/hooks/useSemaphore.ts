import { useMemo } from 'react';
import { CoastalZone, SemaphoreResult } from '@/types';
import { calculateSemaphore } from '@/services/semaphore';
import { getZoneColor } from '@/services/semaphore';

export function useSemaphore(zones: CoastalZone[]) {
  const results = useMemo(() => {
    const map = new Map<string, SemaphoreResult>();
    for (const zone of zones) {
      map.set(zone.id, calculateSemaphore());
    }
    return map;
  }, [zones]);

  const getZoneSemaphore = (zone: CoastalZone): SemaphoreResult => {
    return results.get(zone.id) || {
      color: 'unknown',
      message: 'Sense dades',
      detailedReasons: [],
      factors: { waveHeight: 0, windSpeed: 0, windGusts: 0, windDirection: 0, landWindDetected: false, wavePeriod: 0, waveDirectionVsCoast: 0 },
      confidence: 0,
    };
  };

  const overallStatus = useMemo(() => {
    const counts = { green: 0, yellow: 0, red: 0, unknown: 0 };
    for (const r of results.values()) counts[r.color]++;
    return counts;
  }, [results]);

  return { getZoneSemaphore, overallStatus };
}
