# Website Pribadi — Untuk Mami & Papi

Website sederhana dan pribadi untuk merayakan **Hari Ibu (Mami)** dan **Hari Ayah (Papi)** dengan dua dunia tampilan yang berbeda.

- Halaman awal (`index.html`) menampilkan dua pilihan: **Mami** atau **Papi**.
- Masuk ke **Mami** (`index.html#mami`) → bernuansa blush hangat, surat bergaya kertas, hal-hal kecil yang diingat, galeri Polaroid, dan pesan penutup.
- Masuk ke **Papi** (`index.html#papi`) → bernuansa slate malam & emas hangat, catatan jurnal, timeline pelajaran hidup, arsip foto, dan pesan penutup.

## Cara Mengubah Tulisan & Nama

Buka file `content.js` di text editor (Notepad, VS Code, dll.). Semua teks—nama pengirim, tanggal, isi surat, kenangan, caption foto, dan pesan penutup—berada di file tersebut.

## Cara Memasukkan Foto Asli

1. Buat folder `assets/photos/` di dalam folder proyek ini.
2. Masukkan foto kalian ke folder tersebut (misalnya `mami-1.jpg`, `papi-1.jpg`).
3. Di dalam `content.js`, isi bagian `photo: ""` menjadi `photo: "assets/photos/mami-1.jpg"`.
4. Untuk mengganti foto utama di bagian hero, isi `heroPhoto: "assets/photos/..."`.

Selama `photo` masih kosong, website akan menampilkan bingkai warna hangat otomatis tanpa ikon gambar rusak.

## Cara Membuka Secara Lokal

Cukup klik dua kali file `index.html` untuk membukanya langsung di browser (Chrome, Edge, Safari, dll.).

## Cara Membagikan Secara Pribadi ke Orang Tua

- Kirim langsung folder ini (jika lewat laptop), atau
- Unggah ke layanan gratis seperti **Netlify Drop** / **Vercel** / **GitHub Pages** dengan URL yang tidak disebar ke publik.
- Kamu juga bisa mengirim link langsung:
  - `.../index.html#mami` langsung membuka halaman **Mami**
  - `.../index.html#papi` langsung membuka halaman **Papi**
