/**
 * File: tests/logic.test.js (STARTER untuk siswa)
 * Pola setiap tes: Arrange (siapkan), Act (jalankan), Assert (cek hasil).
 * Tes ini akan GAGAL sampai kamu mengisi src/logic.js. Itu wajar.
 */

// Mengimpor fungsi test dan assert bawaan Node.js (tidak perlu instal apa pun).
import { test } from "node:test";
import assert from "node:assert/strict";
// Mengimpor fungsi yang akan kamu isi.
import { calculateSubtotal, calculateDiscount, calculateTax } from "../src/logic.js";

// Tes 1: subtotal dari dua item.
test("subtotal menjumlahkan harga x jumlah", () => {
  // Arrange: nasi goreng 2 porsi (12.000) dan es teh 1 gelas (4.000).
  const items = [{ price: 12000, quantity: 2 }, { price: 4000, quantity: 1 }];
  // Act: hitung subtotal.
  
  const result = calculateSubtotal(items);
  
  // Assert: hasilnya harus 28.000.
  assert.equal(result, 28000);
});

// Tes 2: diskon belum berlaku di bawah batas.
test("diskon 0 jika subtotal di bawah Rp 50.000", () => {
  // Arrange dan Act: subtotal 49.999.
  const result = calculateDiscount(49999);
  // Assert: tidak ada diskon.
  assert.equal(result, 0);
  // Assert tambahan: tepat di batas (50.000) diskon 5% = 2.500. Placeholder 0 tidak akan lolos.
  assert.equal(calculateDiscount(50000), 2500);
});

// Tes 3: pajak 10%.
test("pajak 10% dari dasar pengenaan", () => {
  // Arrange dan Act: dasar 28.000.
  const result = calculateTax(28000);
  // Assert: pajaknya 2.800.
  assert.equal(result, 2800);
});

// TODO untukmu: tambahkan tes diskon tepat di batas Rp 50.000 (hasilnya 2.500).
