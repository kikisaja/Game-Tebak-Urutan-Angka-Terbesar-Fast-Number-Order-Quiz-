# ⚡ Fast Number Order Quiz (Game Tebak Urutan Angka Terbesar/Terkecil)

Aplikasi game ketangkasan berpikir dan kecepatan motorik (*Fast Number Order Quiz*) berbasis JavaScript murni untuk menguji refleks pemain dalam mengeklik 4 angka acak dari urutan terkecil ke terbesar secepat mungkin.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Array Sorting & Index Tracking:**
   Membandingkan angka yang diklik pengguna dengan array referensi yang telah diurutkan (`.sort((a,b) => a - b)`) menggunakan pelacakan indeks (`expectedIndex`).
2. **Real-time Stopwatch (`setInterval` & `Date.now`):**
   Menghitung durasi waktu penyelesaian secara akurat hingga tingkat desimal detik (`.toFixed(1)`) sejak tombol mulai ditekan.
3. **Dynamic State Disabling & Visual Feedback:**
   Memberikan umpan balik warna hijau/merah pada tombol yang diklik serta mengunci elemen DOM saat permainan berakhir.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Papan waktu, rekor terbaik, grid 4 tombol angka, & tombol mulai
├── style.css        # Desain Neobrutalism biru-pop, grid responsif, & bayangan keras
└── script.js        # Logika pengacakan angka, stopwatch waktu, & event validator
