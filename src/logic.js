/**
 * File: src/logic.js
 * Tujuan: menyimpan seluruh logika perhitungan kasir tanpa bergantung pada DOM.
 * File ini dipakai oleh test dan juga oleh UI di browser.
 */

// Tarif pajak 10% ditulis sebagai angka desimal.
export const TAX_RATE = 0.1;

// Diskon aktif mulai subtotal Rp 50.000 dengan besar 5%.
export const DISCOUNT_THRESHOLD = 50000;
export const DISCOUNT_RATE = 0.05;

// Mengubah satu item menjadi total rupiah, baik dari price x quantity/qty atau dari field total yang sudah ada.
function getItemTotal(item) {
  if (typeof item.total === "number") {
    return item.total;
  }

  const price = Number(item.price ?? 0);
  const quantity = Number(item.quantity ?? item.qty ?? 0);
  return price * quantity;
}

// Menjumlahkan semua item belanja dan selalu mulai dari 0 agar aman saat array kosong.
export function calculateSubtotal(items) {
  return items.reduce((sum, item) => sum + getItemTotal(item), 0);
}

// Memberi diskon 5% jika subtotal mencapai batas minimal, selain itu diskonnya 0.
export function calculateDiscount(subtotal) {
  if (subtotal >= DISCOUNT_THRESHOLD) {
    return Math.round(subtotal * DISCOUNT_RATE);
  }

  return 0;
}

// Menghitung pajak dari nilai yang dikenai pajak lalu membulatkannya ke rupiah terdekat.
export function calculateTax(taxableAmount) {
  return Math.round(Math.max(0, taxableAmount) * TAX_RATE);
}

// Menggabungkan subtotal, diskon, pajak, dan total akhir ke dalam satu objek ringkasan.
export function calculateReceipt(items) {
  const subtotal = calculateSubtotal(items);
  const discount = calculateDiscount(subtotal);
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = calculateTax(taxableAmount);
  const total = taxableAmount + tax;

  return { subtotal, discount, tax, total };
}

// Mengecek apakah uang bayar cukup lalu mengembalikan kembalian atau kekurangan.
export function calculateChange(total, paid) {
  if (paid < total) {
    return { isEnough: false, change: 0, shortage: total - paid };
  }

  return { isEnough: true, change: paid - total, shortage: 0 };
}

// Valid jika nilainya berupa angka, tidak NaN, dan tidak negatif.
export function isValidAmount(amount) {
  return Number.isFinite(amount) && amount >= 0;
}

// Menyamakan bentuk cart agar bisa menerima object { id: qty } atau array item cart.
function normalizeCartEntries(cart) {
  if (Array.isArray(cart)) {
    return cart.map((item) => ({
      id: item.id,
      quantity: Number(item.quantity ?? item.qty ?? 0),
    }));
  }

  return Object.entries(cart).map(([id, quantity]) => ({
    id,
    quantity: Number(quantity),
  }));
}

// Mengubah isi keranjang menjadi baris struk yang berisi nama, jumlah, harga, dan total per item.
export function buildCartLines(cart, menuItems) {
  const entries = normalizeCartEntries(cart);
  const lines = [];

  for (const entry of entries) {
    if (entry.quantity <= 0) {
      continue;
    }

    const menuItem = menuItems.find((item) => item.id === entry.id);
    if (!menuItem) {
      continue;
    }

    lines.push({
      name: menuItem.name,
      quantity: entry.quantity,
      price: menuItem.price,
      total: menuItem.price * entry.quantity,
    });
  }

  return lines;
}
