

import { create } from 'zustand';
import { Category } from '@/types/category';

interface CategoryStore {
  categories: Category[];
  selectedCategory: Category | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setCategories: (categories: Category[]) => void;
  setSelectedCategory: (category: Category | null) => void;
  addCategory: (category: Category) => void;
  updateCategory: (id: number, category: Category) => void;
  removeCategory: (id: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: [],
  selectedCategory: null,
  isLoading: false,
  error: null,

  setCategories: (categories) => set({ categories }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  addCategory: (category) => set((state) => ({ 
    categories: [...state.categories, category] 
  })),
  updateCategory: (id, updatedCategory) => set((state) => ({
    categories: state.categories.map(cat => 
      cat.id === id ? updatedCategory : cat
    )
  })),
  removeCategory: (id) => set((state) => ({
    categories: state.categories.filter(cat => cat.id !== id)
  })),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
}));