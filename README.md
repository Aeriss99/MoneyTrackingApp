# 💸 Lingz99 Finance — Money Tracking App

Aplikasi pencatat keuangan pribadi dengan tampilan **Neobrutalism**, ilustrasi kartun, dan grafik. Berjalan sepenuhnya di browser: tanpa server, data tersimpan di perangkat kamu sendiri.

## Tech Stack
- **Frontend:** Vue 3 + Vite + Tailwind CSS + Chart.js + Pinia + Vue Router
- **Penyimpanan:** `localStorage` browser (tanpa backend)
- **Login:** Telegram Login Widget, atau mode Demo tanpa akun
- **Deploy:** GitHub Pages lewat GitHub Actions (`.github/workflows/deploy.yml`)

## Fitur
- 💰 Tambah, edit, dan hapus transaksi pemasukan/pengeluaran
- 🗂️ Beberapa akun/dompet (Cash, Bank, dll.) dengan saldo masing-masing
- 📊 Grafik pengeluaran per kategori (doughnut) dan tren bulanan (bar)
- 🎯 Budget per kategori per bulan
- 🔍 Cari, filter (tipe, akun, tanggal, nominal), dan urutkan transaksi
- 💾 Backup & restore data ke file JSON
- 🌙 Mode gelap
- 📱 Responsif untuk HP
- 📄 Impor mutasi PDF *(masih demo: belum membaca isi PDF, hanya menampilkan contoh data)*

## Menjalankan di Komputer

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`, lalu klik **Masuk sebagai Guest (Demo)** untuk mencoba tanpa login.

Build untuk produksi:

```bash
npm run build   # hasil di folder dist/
npm run preview # coba hasil build
```

## Login Telegram
Username bot diatur di `src/views/LoginView.vue` (`TELEGRAM_BOT_USERNAME`). Agar widget login muncul, daftarkan domain website ke bot lewat **@BotFather** → `/setdomain`.

## Deploy
Setiap push ke `main` otomatis di-build dan diterbitkan ke GitHub Pages (branch `gh-pages`).

## Struktur Proyek
```
├── index.html
├── src/
│   ├── main.js
│   ├── App.vue
│   ├── router/index.js        # Rute login & dashboard
│   ├── stores/                # Pinia: auth, transactions, budget, toast
│   ├── utils/storage.js       # Baca localStorage dengan aman
│   ├── views/                 # LoginView, DashboardView
│   ├── components/            # Form, daftar, grafik, budget, backup, ilustrasi
│   └── styles/main.css        # Tailwind + gaya neobrutalism
├── tailwind.config.js
└── vite.config.js
```

## Catatan Data
Data hanya tersimpan di browser yang kamu pakai. Membersihkan data browser atau pindah perangkat akan menghilangkan data, jadi gunakan fitur **Backup** secara berkala.
