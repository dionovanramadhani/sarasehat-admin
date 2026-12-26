'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/services/auth.service';
import { AuthUser, LoginPayload } from '@/types/auth';

export const AUTH_ME_QUERY_KEY = ['auth', 'me'] as const;

export function useMe(initialData?: AuthUser) {
  return useQuery({
    queryKey: AUTH_ME_QUERY_KEY,
    initialData,
    retry: false,
    staleTime: 60 * 1000,
    queryFn: async () => {
      const res = await authService.me();
      return res.data;
    },
  });
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const res = await authService.login(payload);
      return res.data;
    },
    onSuccess: (data) => {
      if (data?.user) {
        queryClient.setQueryData(AUTH_ME_QUERY_KEY, data.user);
      }
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const res = await authService.logout();
      return res.data;
    },
    onSettled: () => {
      queryClient.removeQueries({ queryKey: AUTH_ME_QUERY_KEY });
      queryClient.clear();
    },
  });
}
