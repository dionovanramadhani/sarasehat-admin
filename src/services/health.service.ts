import { apiRequest } from '@/lib/api-client';
import { HealthData } from '@/types/api';

export const healthService = {
  getHealth: () => apiRequest<HealthData>('/health'),
};
