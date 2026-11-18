/**
 * File: src/menu.js
 * Tujuan: menyimpan daftar menu kantin sebagai DATA, terpisah dari logika dan tampilan.
 * Dengan begitu, menambah menu cukup mengedit file ini.
 * Dipakai oleh: src/main.js
 * Tag Git: c1-step-03-validasi (menu dipindah dari main.js ke file ini)
 */

// Daftar menu sebagai array objek. Setiap objek punya id unik, nama, dan harga dalam rupiah.
// Object.freeze mencegah data menu berubah tanpa sengaja saat program berjalan.
export const MENU_ITEMS = Object.freeze([
  // Menu pertama: nasi goreng, harga Rp 12.000.
  Object.freeze({ id: "nasi-goreng", name: "Nasi Goreng", price: 12000 }),
  // Menu kedua: es teh, harga Rp 4.000.
  Object.freeze({ id: "es-teh", name: "Es Teh", price: 4000 }),
  // Menu ketiga: roti bakar, harga Rp 8.000.
  Object.freeze({ id: "roti-bakar", name: "Roti Bakar", price: 8000 }),
]);
