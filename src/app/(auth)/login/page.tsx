'use client';

import { useState } from 'react';
import { useLogin } from '@/hooks/useAuth';
import { LoginRequest } from '@/types/auth';

export default function LoginPage() {
  const [credentials, setCredentials] = useState<LoginRequest>({
    email: '',
    password: '',
  });
  
  const loginMutation = useLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(credentials);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Login now!</h1>
          <p className="py-6">
            Silakan masukkan kredensial Anda untuk mengakses sistem POS Kita.
          </p>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form className="card-body" onSubmit={handleSubmit}>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="Masukkan email"
                className="input input-bordered"
                value={credentials.email}
                onChange={handleInputChange}
                required
                disabled={loginMutation.isPending}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                name="password"
                placeholder="Masukkan password"
                className="input input-bordered"
                value={credentials.password}
                onChange={handleInputChange}
                required
                disabled={loginMutation.isPending}
              />
              <label className="label">
                <a href="#" className="label-text-alt link link-hover">
                  Lupa password?
                </a>
              </label>
            </div>
            
            {loginMutation.isError && (
              <div className="alert alert-error">
                <span>{loginMutation.error?.message || 'Login gagal!'}</span>
              </div>
            )}
            
            <div className="form-control mt-6">
              <button 
                type="submit"
                className={`w-full btn btn-primary ${loginMutation.isPending ? 'loading' : ''}`}
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? (
                  <>
                    <span className="loading loading-spinner"></span>
                    Loading...
                  </>
                ) : (
                  'Login'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}