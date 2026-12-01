# Happy Birthday, Nica Sayangku — 02 Desember 2026

Aplikasi web ucapan ulang tahun interaktif bergaya **editorial luxury** dengan animasi SVG + GSAP *"Cupid's Arrow Surprise"*, galeri kenangan, surat cinta bersegel lilin digital, kapsul semangat, dan pemutar musik piringan vinyl.

---

## Cara Mengganti Foto (`1` – `6`) & Musik (`lagu.mp3`)

### 1. Mengganti Foto (`public/images/`)
Letakkan atau ganti ke-6 foto di dalam folder `public/images/` dengan nama:
- `public/images/1.jpeg` (atau `.jpg` / `.png`) — **Bagian 1: Tentang Dirimu (Solo Nica 1)**
- `public/images/2.jpeg` (atau `.jpg` / `.png`) — **Bagian 1: Tentang Dirimu (Solo Nica 2)**
- `public/images/3.jpeg` (atau `.jpg` / `.png`) — **Bagian 1: Tentang Dirimu (Solo Nica 3)**
- `public/images/4.jpeg` (atau `.jpg` / `.png`) — **Bagian 1: Tentang Dirimu (Foto 4)**
- `public/images/5.jpeg` (atau `.jpg` / `.png`) — **Bagian 2: Kita & Cerita Kita (Kebersamaan 1)**
- `public/images/6.jpeg` (atau `.jpg` / `.png`) — **Bagian 2: Kita & Cerita Kita (Kebersamaan 2)**

> **Catatan:** Foto sudah dioptimasi dalam format `.webp` untuk kecepatan akses di HP, sementara file `.jpeg` asli tetap tersimpan sebagai cadangan. Aplikasi otomatis mendeteksi `.webp`, `.jpeg`, `.jpg`, maupun `.png`, dan Anda dapat mengatur fokus wajah (`focalPoint`) per foto di [`src/data/content.js`](src/data/content.js).

### 2. Mengganti Lagu Latar (`public/audio/`)
1. Saat ini lagu latar menggunakan `public/audio/Perunggu - Berhasil.mp3`.
2. Jika ingin mengganti dengan lagu lain, letakkan file audio di `public/audio/` lalu perbarui nama file serta judulnya di [`src/data/content.js`](src/data/content.js) pada bagian `audio`.
3. Jika ingin memakai tautan audio online, isi properti `audio.externalUrl` di [`src/data/content.js`](src/data/content.js).
4. Jika file audio tidak ditemukan, pemutar musik otomatis memainkan alunan *music-box* lembut sebagai fallback.

### 3. Mengedit Teks Ucapan, Judul Lagu, & Pesan Semangat
Seluruh teks ucapan, surat cinta, judul lagu, dan daftar pesan pada *Jar of Wishes* terpusat di satu file:
- [`src/data/content.js`](src/data/content.js)

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk membuat *production build*:

```bash
npm run build
npm run preview
```

---

## Deploy ke GitHub Pages atau Vercel

- **GitHub Pages:** Workflow otomatis sudah tersedia di `.github/workflows/deploy.yml`. Setelah push ke branch `main`, aktifkan **Settings → Pages → Source: GitHub Actions** pada repositori GitHub Anda.
- **Vercel:** Impor repositori GitHub ini di Vercel; konfigurasi `vercel.json` dan `vite.config.js` sudah siap pakai (`Build Command: npm run build`, `Output Directory: dist`).
