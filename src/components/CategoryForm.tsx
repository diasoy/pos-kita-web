'use client';

import { useState, useEffect } from 'react';
import { Category } from '@/types/category';

interface CategoryFormProps {
  category?: Category | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string }) => void;
  isLoading?: boolean;
  mode: 'create' | 'edit';
}

export default function CategoryForm({
  category,
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
  mode
}: CategoryFormProps) {
  const [name, setName] = useState('');

  useEffect(() => {
    if (mode === 'edit' && category) {
      setName(category.name);
    } else {
      setName('');
    }
  }, [category, mode, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit({ name: name.trim() });
    }
  };

  const handleClose = () => {
    setName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg mb-4">
          {mode === 'create' ? 'Tambah Kategori Baru' : 'Edit Kategori'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Nama Kategori</span>
            </label>
            <input
              type="text"
              placeholder="Masukkan nama kategori"
              className="input input-bordered w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isLoading}
              autoFocus
            />
          </div>

          <div className="modal-action">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleClose}
              disabled={isLoading}
            >
              Batal
            </button>
            <button
              type="submit"
              className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
              disabled={isLoading || !name.trim()}
            >
              {isLoading ? (
                <>
                  <span className="loading loading-spinner"></span>
                  Loading...
                </>
              ) : (
                mode === 'create' ? 'Tambah' : 'Simpan'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
