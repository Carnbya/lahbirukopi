# Lahbirukopi — Tugas Cloud Computing (Vercel PaaS)

Katalog produk UMKM: Next.js + Postgres (Supabase via Vercel Marketplace).

## Jalankan lokal (Node.js 20+)
```bash
npm install
cp .env.example .env.local   # isi DATABASE_URL dari Supabase (Transaction pooler)
npm run dev
```

## Halaman
- `/` — katalog, formulir tambah produk 
- `/produk` — data yang tersimpan di tabel `products`
- `/api/produk` — data yang sama dalam format JSON
- `/health` — cek koneksi database

Kredensial database hanya disimpan sebagai environment variable di Vercel.
