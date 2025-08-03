import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { categoryApi, CreateCategoryRequest, UpdateCategoryRequest } from '@/lib/api/category';
import { useAuthStore } from '@/store/authStore';
import { useCategoryStore } from '@/store/categoryStore';
import { useEffect } from 'react';

// Query Keys
export const categoryKeys = {
  all: ['categories'] as const,
  detail: (id: number) => ['categories', id] as const,
};

// Get all categories
export const useCategories = () => {
  const { token } = useAuthStore();
  const { setCategories, setLoading, setError } = useCategoryStore();

  const query = useQuery({
    queryKey: categoryKeys.all,
    queryFn: () => {
      if (!token) throw new Error('No authentication token');
      return categoryApi.getAll(token);
    },
    enabled: !!token,
  });

  useEffect(() => {
    if (query.data) {
      setCategories(query.data.data);
      setLoading(false);
      setError(null);
    }
    if (query.error) {
      setError(query.error instanceof Error ? query.error.message : 'Failed to fetch categories');
      setLoading(false);
    }
    if (query.isLoading) {
      setLoading(true);
    }
  }, [query.data, query.error, query.isLoading, setCategories, setLoading, setError]);

  return query;
};

// Get category by ID
export const useCategory = (id: number) => {
  const { token } = useAuthStore();

  return useQuery({
    queryKey: categoryKeys.detail(id),
    queryFn: () => {
      if (!token) throw new Error('No authentication token');
      return categoryApi.getById(id, token);
    },
    enabled: !!token && !!id,
  });
};

// Create category
export const useCreateCategory = () => {
  const { token } = useAuthStore();
  const { addCategory } = useCategoryStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCategoryRequest) => {
      if (!token) throw new Error('No authentication token');
      return categoryApi.create(data, token);
    },
    onSuccess: (response) => {
      addCategory(response.data);
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
  });
};

// Update category
export const useUpdateCategory = () => {
  const { token } = useAuthStore();
  const { updateCategory } = useCategoryStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateCategoryRequest }) => {
      if (!token) throw new Error('No authentication token');
      return categoryApi.update(id, data, token);
    },
    onSuccess: (response, { id }) => {
      updateCategory(id, response.data);
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
      queryClient.invalidateQueries({ queryKey: categoryKeys.detail(id) });
    },
  });
};

// Delete category
export const useDeleteCategory = () => {
  const { token } = useAuthStore();
  const { removeCategory } = useCategoryStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => {
      if (!token) throw new Error('No authentication token');
      return categoryApi.delete(id, token);
    },
    onSuccess: (_, id) => {
      removeCategory(id);
      queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
  });
};
