import { ApiResponse } from '@/types/api';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export class ApiError extends Error {
  statusCode: number;
  details: string | string[] | null;

  constructor(statusCode: number, err: string | string[] | null) {
    const message = Array.isArray(err) ? err.join(', ') : (err ?? 'Request failed');
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.details = err;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  const url = `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;

  const response = await fetch(url, {
    ...options,
    credentials: 'include', // Dual Auth: sends HttpOnly access_token cookie automatically
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const text = await response.text();
  let payload: ApiResponse<T> | null = null;

  try {
    payload = text ? (JSON.parse(text) as ApiResponse<T>) : null;
  } catch {
    payload = null;
  }

  if (!response.ok || !payload || payload.msg === '!OK') {
    throw new ApiError(
      payload?.statusCode ?? response.status,
      payload?.err ?? (text || `Request failed (${response.status})`),
    );
  }

  return payload;
}
