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

> **Catatan:** Aplikasi otomatis mendeteksi ekstensi `.jpeg`, `.jpg`, `.png`, maupun `.webp`. Anda juga bisa mengatur ekstensi utama di [`src/data/content.js`](src/data/content.js) pada properti `photoExtension`.

### 2. Mengganti Lagu Latar (`public/audio/`)
1. Siapkan file audio favorit Anda dan beri nama **`lagu.mp3`**.
2. Simpan ke dalam folder `public/audio/lagu.mp3`.
3. Jika ingin memakai tautan audio online, buka [`src/data/content.js`](src/data/content.js) dan isi properti `audio.externalUrl`.
4. Jika `lagu.mp3` belum ditambahkan, pemutar musik otomatis memainkan alunan *music-box* lembut sebagai fallback agar kejutan tetap terasa hangat.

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
