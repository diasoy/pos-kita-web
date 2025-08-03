import Link from "next/link";

export default function Home() {

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">Selamat Datang di POS Kita</h1>
          <p className="py-6">
            Sistem Point of Sale yang modern dan mudah digunakan untuk bisnis Anda.
            Kelola produk, transaksi, dan laporan dengan mudah.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/categories" className="btn btn-primary">
              Kelola Kategori
            </Link>
            <Link href="/products" className="btn btn-secondary">
              Kelola Produk
            </Link>
            <Link href="/transaction" className="btn btn-accent">
              Transaksi Baru
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}