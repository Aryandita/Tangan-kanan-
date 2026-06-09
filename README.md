# Alphabot - Modernized

Bot ini telah di-refactor untuk menggunakan `@whiskeysockets/baileys` yang mendukungan koneksi WhatsApp Socket API terbaru.

## Tahapan Migrasi
1. **Setup Env:** Ganti file `settings.js` dan gunakan `.env` untuk kredensial API (salin `.env.example`).
2. **Koneksi:** Menggunakan versi library yang di-maintain `@whiskeysockets/baileys`.
3. **Legacy Migration:** Sebagian besar fitur masih mengandalkan struktur lama yang dapat ditemukan di `src/handlers/legacy_index_backup.js`.
4. Kode obfuscated sudah dihapus.
