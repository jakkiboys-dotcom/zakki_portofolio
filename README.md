# Zakki — Portofolio Web

Portofolio satu halaman untuk Zakki, web developer. Dibangun dengan React dan Vite, tanpa library tambahan.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Struktur

- `src/data.js` — semua konten: profil, proyek, layanan, stack.
- `src/components/` — Nav, Hero, Marquee, Work, About, Contact, Footer, ProjectVisual.
- `src/styles.css` — seluruh gaya, termasuk warna dan tipografi.
- `src/App.jsx` — susunan halaman dan animasi saat scroll.

## Yang perlu diganti

1. **Nama dan email.** Edit `profile` di `src/data.js`. Email juga dipakai di menu mobile dan formulir kontak.
2. **Proyek.** Edit atau tambah objek di array `projects` di `src/data.js`. Isi `title`, `category`, `year`, `summary`, `description`, `highlights`, dan `stack`. Tambahkan kategori baru juga di array `filters`.
3. **Visual proyek.** Saat ini visualnya ilustrasi CSS di `src/components/ProjectVisual.jsx`. Untuk yang lebih nyata, ganti dengan screenshot atau `<img>` di dalam `.project__visual` dan `.project-dialog__media`.
4. **Warna dan font.** Variabel di bagian `:root` pada `src/styles.css`; font diatur di `index.html`.
5. **Foto.** Jika ingin pakai potret, tambahkan file di `public/` dan tampilkan di `Hero.jsx`.

## Catatan

Nama proyek, angka pengalaman, dan detail kerja di sini adalah contoh. Ganti dengan proyek dan pengalaman yang sebenarnya sebelum dipublikasikan.

## Deploy

Untuk Vercel atau Netlify, set build command `npm run build` dan output directory `dist`.