# Rencana Pengembangan Bot WhatsApp (Alphabot)

Berdasarkan analisis terhadap *codebase* saat ini, bot WhatsApp ini masih menggunakan arsitektur monolitik yang sudah usang dan library dasar yang tidak lagi didukung secara optimal. Berikut adalah rencana pengembangan (Development Plan) yang direkomendasikan untuk membuat bot ini lebih modern, mudah dipelihara (maintainable), dan aman.

## 1. Pembaruan Library Utama (Migrasi Baileys)
**Masalah saat ini:** Proyek menggunakan `@adiwajshing/baileys` versi `^3.5.3` yang sudah sangat usang (legacy). Versi lama sering mengalami kendala koneksi dengan update WhatsApp Multi-Device terbaru.
**Solusi:**
- Migrasi dari Baileys versi lama ke versi terbaru (saat ini dikelola oleh `@whiskeysockets/baileys`).
- Ubah arsitektur dari koneksi konvensional ke koneksi Socket (Multi-Device API).
- Perbarui sistem autentikasi dari `session.json` tunggal menjadi folder *state* (misal: `auth_info_baileys`).

## 2. Restrukturisasi & Modularisasi Kode (Refactoring)
**Masalah saat ini:** File `index.js` berukuran sangat besar (>8.000 baris kode). Hal ini menyulitkan pencarian bug, penambahan fitur, dan kolaborasi.
**Solusi:**
- **Pemisahan Konfigurasi & Koneksi:** Pindahkan logika untuk mengelola koneksi (QR Code, Reconnect, Session) ke file terpisah (misal: `connection.js`).
- **Pemisahan Handler Pesan:** Buat folder `handlers/` untuk menangani logika pesan masuk.
- **Sistem Command Modular:** Ubah sistem *switch-case* raksasa di `index.js` menjadi arsitektur plugin/modular. Buat folder `commands/` atau `plugins/` di mana setiap file berisi satu atau beberapa perintah terkait (misal: `commands/downloader.js`, `commands/sticker.js`).
- **Utilitas:** Pindahkan fungsi-fungsi pembantu yang berulang ke dalam folder `utils/` atau `lib/`.

## 3. Keamanan dan Manajemen Konfigurasi
**Masalah saat ini:** Pengaturan sensitif seperti API Key dan nomor Owner (di `settings.js`) di-hardcode ke dalam kode.
**Solusi:**
- Implementasikan `dotenv`.
- Pindahkan data sensitif (API Keys, Nomor Owner) ke dalam file `.env` dan pastikan file tersebut dimasukkan ke dalam `.gitignore`.
- Baca konfigurasi menggunakan `process.env`.

## 4. Penghapusan / Refactor Kode Obfuscated
**Masalah saat ini:** Terdapat file `zeeone.js` yang dikaburkan (obfuscated). Penggunaan kode obfuscated di lingkungan Node.js (terutama di backend) menimbulkan risiko keamanan karena mempersulit audit kode, serta tidak bisa dimodifikasi.
**Solusi:**
- Identifikasi fungsi utama dari `zeeone.js` (biasanya berisi *bootstrap* atau validasi tertentu).
- Tulis ulang logika tersebut secara transparan (open-source) dan hapus kode obfuscated tersebut.

## 5. Pembaruan Dependensi (Dependency Update)
**Masalah saat ini:** Banyak dependensi pihak ketiga di `package.json` yang menggunakan versi lama dan mungkin rentan (*vulnerable*).
**Solusi:**
- Jalankan audit keamanan dengan `npm audit`.
- Lakukan pembaruan dependensi (seperti `axios`, `fluent-ffmpeg`, dsb.) ke versi mayor terbaru yang stabil.
- Hapus modul yang sudah tidak digunakan (dead code/dependencies).

## 6. Standarisasi Kode & Kualitas (Linting & Formatting)
**Masalah saat ini:** Belum ada standar penulisan kode yang jelas.
**Solusi:**
- Tambahkan konfigurasi **ESLint** dan **Prettier**.
- Terapkan aturan format kode otomatis untuk mempermudah pengembangan jangka panjang.

## Ringkasan Tahapan Eksekusi (Roadmap)
- **Fase 1:** Setup ulang struktur direktori dan environment variables (.env).
- **Fase 2:** Upgrade `@adiwajshing/baileys` ke `@whiskeysockets/baileys` dan pastikan bot bisa terhubung (login) dengan baik di versi Multi-Device.
- **Fase 3:** Pindahkan sistem *switch-case* di `index.js` sedikit demi sedikit ke struktur plugin/modular.
- **Fase 4:** Tulis ulang file obfuscated (`zeeone.js`) dengan logika Native.
- **Fase 5:** Pembersihan akhir (hapus *dead code*), *update* seluruh NPM package, dan finalisasi testing.
