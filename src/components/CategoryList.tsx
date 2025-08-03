'use client';

import { Category } from '@/types/category';
import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';

interface CategoryListProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (id: number) => void;
  isLoading?: boolean;
  deleteLoading?: number; // ID of category being deleted
}

export default function CategoryList({
  categories,
  onEdit,
  onDelete,
  isLoading = false,
  deleteLoading
}: CategoryListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card bg-base-100 shadow-md">
            <div className="card-body">
              <div className="skeleton h-4 w-1/3"></div>
              <div className="skeleton h-3 w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-2">📁</div>
        <p className="text-gray-500">Belum ada kategori</p>
        <p className="text-sm text-gray-400">Tambah kategori pertama Anda</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {categories.map((category) => (
        <div key={category.id} className="card bg-base-100 shadow-md hover:shadow-lg transition-shadow">
          <div className="card-body">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="card-title text-lg">{category.name}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Dibuat {formatDistanceToNow(new Date(category.created_at), { 
                    addSuffix: true, 
                    locale: id 
                  })}
                </p>
                {category.updated_at !== category.created_at && (
                  <p className="text-xs text-gray-400">
                    Diupdate {formatDistanceToNow(new Date(category.updated_at), { 
                      addSuffix: true, 
                      locale: id 
                    })}
                  </p>
                )}
              </div>
              
              <div className="flex gap-2">
                <button
                  className="btn btn-sm btn-ghost btn-square"
                  onClick={() => onEdit(category)}
                  title="Edit kategori"
                >
                  ✏️
                </button>
                <button
                  className={`btn btn-sm btn-ghost btn-square text-error hover:bg-error hover:text-error-content ${
                    deleteLoading === category.id ? 'loading' : ''
                  }`}
                  onClick={() => onDelete(category.id)}
                  disabled={deleteLoading === category.id}
                  title="Hapus kategori"
                >
                  {deleteLoading === category.id ? (
                    <span className="loading loading-spinner loading-xs"></span>
                  ) : (
                    '🗑️'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
