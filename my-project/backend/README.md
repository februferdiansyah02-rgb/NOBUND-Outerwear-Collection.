# Backend (API)

Struktur API (controller + routes) untuk frontend NOBOUND. Order disimpan ke **Supabase**.

## Setup
```bash
cd backend
cp .env.example .env   # isi SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY
npm install
npm run dev
```
Jalankan SQL di `backend/supabase.sql` lewat Supabase SQL Editor untuk membuat tabel `orders`.

## Endpoint
- `GET /api/products` - list produk (section Shop/Model)
- `GET /api/products/:id` - detail produk
- `GET /api/products/search?q=` - pencarian produk (Search navbar)
- `POST /api/orders` - buat pesanan (form ORDER NOW)
  body: `{ productId, productName, color, quantity, total, customer: { name, email, phone, address } }`
- `GET /api/orders` - list pesanan
- `POST /api/contact` - kirim pesan contact
- `GET/POST/DELETE /api/cart` - cart
- `GET/POST/DELETE /api/wishlist` - wishlist
- `POST /api/auth/register|login`, `GET /api/auth/me` - account

Catatan: endpoint selain orders masih in-memory (stub). Orders sudah pakai Supabase (`controllers/orderController.js`).
