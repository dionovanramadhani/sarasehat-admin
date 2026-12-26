export interface ApiResponse<T = unknown> {
  statusCode: number;
  msg: 'OK' | '!OK';
  data: T | null;
  err: string | string[] | null;
}

export interface PaginatedData<T> {
  items: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface HealthData {
  service: string;
  environment: string;
  timezone: string;
  database: 'up' | 'down';
  timestamp: string;
}
