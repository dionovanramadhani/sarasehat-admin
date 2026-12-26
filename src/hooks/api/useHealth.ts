'use client';

import { useQuery } from '@tanstack/react-query';
import { healthService } from '@/services/health.service';

export const HEALTH_QUERY_KEY = ['health'] as const;

export function useHealth() {
  return useQuery({
    queryKey: HEALTH_QUERY_KEY,
    queryFn: async () => {
      const res = await healthService.getHealth();
      return res.data;
    },
  });
}
