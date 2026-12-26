import { cookies } from 'next/headers';
import { ApiResponse } from '@/types/api';
import { AuthUser } from '@/types/auth';

const SERVER_API_URL =
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:3001/api';

/**
 * Validates the HttpOnly `access_token` cookie against `sarasehat-api` on the server.
 * Returns the authenticated user only if the token is genuinely valid; otherwise null.
 * This prevents stale/invalid cookies from causing /dashboard <-> /login redirect loops.
 */
export async function getServerSession(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token')?.value;

  if (!token) {
    return null;
  }

  try {
    const response = await fetch(`${SERVER_API_URL}/auth/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as ApiResponse<AuthUser>;
    if (payload.msg !== 'OK' || !payload.data) {
      return null;
    }

    return payload.data;
  } catch {
    return null;
  }
}
