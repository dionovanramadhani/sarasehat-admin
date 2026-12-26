import { apiRequest } from '@/lib/api-client';
import { AuthUser, LoginPayload, LoginResponse } from '@/types/auth';

export const authService = {
  login: (payload: LoginPayload) =>
    apiRequest<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  logout: () =>
    apiRequest<{ loggedOut: boolean }>('/auth/logout', {
      method: 'POST',
    }),
  me: () => apiRequest<AuthUser>('/auth/me'),
};
