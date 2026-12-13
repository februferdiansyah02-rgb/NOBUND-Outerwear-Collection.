# UNFRAME / NOBOUND — Fashion Landing Page

Website landing page bertema fashion streetwear yang menampilkan koleksi pakaian musim dingin (winter collection) dengan desain editorial yang bold. Dibangun menggunakan **React + TypeScript + Vite + Tailwind CSS**.

## Tentang Website

Website ini merupakan showcase produk fashion dengan gaya visual minimalis-monokrom, tipografi besar, dan efek 3D. Pengunjung dapat menjelajahi koleksi dan melakukan pemesanan langsung melalui WhatsApp.

## Fitur

- **Hero Section** — Tampilan pembuka dengan teks raksasa "NOBOUND", gambar model, dan elemen editorial.
- **Product Showcase** — Section presentasi produk unggulan (Winter Jacket) dengan layout fullscreen.
- **3D Circular Gallery** — Galeri produk berbentuk silinder 3D yang dapat diputar dengan drag (mouse) atau swipe (sentuh).
- **Product Detail Modal** — Detail produk dengan animasi masuk/keluar, mencakup:
  - Pemilihan warna
  - Pengaturan jumlah (quantity)
  - Perhitungan total harga otomatis (format Rupiah)
- **Order via WhatsApp** — Tombol pesanan menghasilkan pesan WhatsApp otomatis berisi detail produk, warna, jumlah, dan total harga.
- **Responsive Design** — Tampilan dioptimalkan untuk mobile dan desktop.

## Teknologi

| Teknologi | Keterangan |
|-----------|------------|
| [React 19](https://react.dev) | Library UI |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Vite](https://vite.dev) | Build tool & dev server |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first styling |
| ESLint | Linting |

## Struktur Proyek

```
my-project/
├── public/
│   └── images/            # Aset gambar produk & model
├── src/
│   ├── Pages/
│   │   ├── Home.tsx       # Hero section / navbar
│   │   ├── product_1.tsx  # Showcase produk unggulan
│   │   └── Model.tsx      # Galeri 3D + modal pemesanan
│   ├── assets/            # Aset gambar & ikon
│   ├── App.tsx            # Komposisi halaman
│   ├── main.tsx           # Entry point
│   └── index.css          # Import font & animasi kustom
├── index.html
├── vite.config.ts
└── package.json
```

## Menjalankan Proyek

### Prasyarat

- [Node.js](https://nodejs.org) versi 18+ (disarankan versi terbaru)
- npm

### Instalasi

```bash
npm install
```

### Mode Development

```bash
npm run dev
```

Buka `http://localhost:5173` di browser.

### Build untuk Produksi

```bash
npm run build
```

### Preview Hasil Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Kustomisasi

- **Nomor WhatsApp**: ubah variabel `phone` pada fungsi `orderProduct` di `src/Pages/Model.tsx`.
- **Daftar Produk**: ubah array `products` (nama, kategori, harga, gambar, warna) di `src/Pages/Model.tsx`.
- **Gambar**: letakkan file gambar di `public/images/`.
- **Font**: dikonfigurasi di `src/index.css` (Anton & Montserrat).

## Lisensi

Proyek ini bersifat privat dan dibuat untuk keperluan internal.
