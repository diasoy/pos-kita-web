import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api/auth';
import { useAuthStore } from '@/store/authStore';
import { LoginRequest } from '@/types/auth';

export const useLogin = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { setAuth } = useAuthStore();

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authApi.login(credentials),
    onSuccess: (data) => {
      // Simpan auth data ke Zustand store
      setAuth(data.user, data.token);
      
      // Invalidate dan refetch queries yang memerlukan auth
      queryClient.invalidateQueries({ queryKey: ['user'] });
      
      // Redirect ke dashboard atau halaman utama
      router.push('/');
    },
    onError: (error) => {
      console.error('Login error:', error);
      // Error handling bisa ditambahkan di sini (toast notification, dll)
    },
  });
};

export const useLogout = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { logout, token } = useAuthStore();

  return useMutation({
    mutationFn: () => {
      if (!token) {
        throw new Error('No token available');
      }
      return authApi.logout(token);
    },
    onSuccess: () => {
      // Clear auth state
      logout();
      
      // Clear all cached queries
      queryClient.clear();
      
      // Redirect ke login
      router.push('/login');
    },
    onError: (error) => {
      console.error('Logout error:', error);
      // Tetap logout meskipun API call gagal
      logout();
      queryClient.clear();
      router.push('/login');
    },
  });
};
