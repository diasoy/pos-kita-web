'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/common/Navbar';
import CategoryForm from '@/components/CategoryForm';
import CategoryList from '@/components/CategoryList';
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '@/hooks/useCategory';
import { useCategoryStore } from '@/store/categoryStore';
import { Category } from '@/types/category';

export default function CategoriesPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Category | null>(null);
  
  // Hooks
  const { data: categoriesData, isLoading, error, refetch } = useCategories();
  const { categories } = useCategoryStore();
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();

  // Handlers
  const handleCreateNew = () => {
    setEditingCategory(null);
    setIsFormOpen(true);
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (data: { name: string }) => {
    try {
      if (editingCategory) {
        // Update existing category
        await updateMutation.mutateAsync({
          id: editingCategory.id,
          data
        });
      } else {
        // Create new category
        await createMutation.mutateAsync(data);
      }
      setIsFormOpen(false);
      setEditingCategory(null);
    } catch (error) {
      console.error('Form submission error:', error);
      // Error will be handled by the mutation's onError
    }
  };

  const handleDelete = (id: number) => {
    const category = categories.find(cat => cat.id === id);
    if (category) {
      setDeleteConfirm(category);
    }
  };

  const confirmDelete = async () => {
    if (deleteConfirm) {
      try {
        await deleteMutation.mutateAsync(deleteConfirm.id);
        setDeleteConfirm(null);
      } catch (error) {
        console.error('Delete error:', error);
      }
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingCategory(null);
  };

  return (
    <ProtectedRoute>
      {/* <Navbar /> */}
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Kategori Produk</h1>
            <p className="text-gray-600 mt-2">
              Kelola kategori untuk mengorganisir produk Anda
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={handleCreateNew}
          >
            ➕ Tambah Kategori
          </button>
        </div>

        {/* Stats */}
        <div className="stats shadow mb-8">
          <div className="stat">
            <div className="stat-title">Total Kategori</div>
            <div className="stat-value text-primary">
              {categoriesData?.totalCategory || categories.length}
            </div>
            <div className="stat-desc">
              {isLoading ? 'Memuat...' : 'Kategori aktif'}
            </div>
          </div>
        </div>

        {/* Error handling */}
        {error && (
          <div className="alert alert-error mb-6">
            <span>❌ {error.message}</span>
            <button 
              className="btn btn-sm btn-ghost"
              onClick={() => refetch()}
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* Mutation errors */}
        {createMutation.error && (
          <div className="alert alert-error mb-6">
            <span>❌ Gagal menambah kategori: {createMutation.error.message}</span>
          </div>
        )}

        {updateMutation.error && (
          <div className="alert alert-error mb-6">
            <span>❌ Gagal mengupdate kategori: {updateMutation.error.message}</span>
          </div>
        )}

        {deleteMutation.error && (
          <div className="alert alert-error mb-6">
            <span>❌ Gagal menghapus kategori: {deleteMutation.error.message}</span>
          </div>
        )}

        {/* Success messages */}
        {createMutation.isSuccess && (
          <div className="alert alert-success mb-6">
            <span>✅ Kategori berhasil ditambahkan!</span>
          </div>
        )}

        {updateMutation.isSuccess && (
          <div className="alert alert-success mb-6">
            <span>✅ Kategori berhasil diupdate!</span>
          </div>
        )}

        {deleteMutation.isSuccess && (
          <div className="alert alert-success mb-6">
            <span>✅ Kategori berhasil dihapus!</span>
          </div>
        )}

        {/* Category List */}
        <CategoryList
          categories={categories}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isLoading={isLoading}
          deleteLoading={deleteMutation.isPending ? deleteConfirm?.id : undefined}
        />

        {/* Category Form Modal */}
        <CategoryForm
          category={editingCategory}
          isOpen={isFormOpen}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
          isLoading={createMutation.isPending || updateMutation.isPending}
          mode={editingCategory ? 'edit' : 'create'}
        />

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="modal modal-open">
            <div className="modal-box">
              <h3 className="font-bold text-lg text-error">
                ⚠️ Konfirmasi Hapus
              </h3>
              <p className="py-4">
                Apakah Anda yakin ingin menghapus kategori{' '}
                <span className="font-bold">&ldquo;{deleteConfirm.name}&rdquo;</span>?
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Tindakan ini tidak dapat dibatalkan.
              </p>
              <div className="modal-action">
                <button
                  className="btn btn-ghost"
                  onClick={() => setDeleteConfirm(null)}
                  disabled={deleteMutation.isPending}
                >
                  Batal
                </button>
                <button
                  className={`btn btn-error ${deleteMutation.isPending ? 'loading' : ''}`}
                  onClick={confirmDelete}
                  disabled={deleteMutation.isPending}
                >
                  {deleteMutation.isPending ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      Menghapus...
                    </>
                  ) : (
                    '🗑️ Hapus'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}