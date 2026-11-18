/**
 * File: src/ui.js
 * Tujuan: menampilkan data ke halaman dan membaca nilai dari input.
 * File ini TIDAK menghitung apa pun. Perhitungan hanya ada di logic.js.
 */

export function formatRupiah(value) {
  return Number(value).toLocaleString("id-ID");
}

export function renderMenu(container, menuItems) {
  container.textContent = "";

  for (const item of menuItems) {
    const row = document.createElement("div");
    row.className = "menu-item";
    row.dataset.id = item.id;

    const nama = document.createElement("span");
    nama.className = "menu-name";
    nama.textContent = item.name;

    const harga = document.createElement("span");
    harga.className = "harga";
    harga.textContent = `Rp ${formatRupiah(item.price)}`;

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "btn-add";
    addButton.textContent = "+ Tambah";
    addButton.dataset.action = "add";

    row.append(nama, harga, addButton);
    container.append(row);
  }
}

export function renderCart(container, lines) {
  container.textContent = "";

  if (lines.length === 0) {
    const empty = document.createElement("div");
    empty.className = "cart-empty";
    empty.textContent = "Keranjang kosong";
    container.append(empty);
    return;
  }

  for (const line of lines) {
    const row = document.createElement("div");
    row.className = "cart-line";
    row.textContent = `${line.name} x ${line.quantity} = Rp ${formatRupiah(line.total)}`;
    container.append(row);
  }
}

export function renderReceipt(container, receipt) {
  container.textContent = "";

  const rows = [
    { label: "Subtotal", value: receipt.subtotal, isTotal: false },
    { label: "Diskon", value: receipt.discount, isTotal: false },
    { label: "Pajak", value: receipt.tax, isTotal: false },
    { label: "TOTAL", value: receipt.total, isTotal: true },
  ];

  for (const { label, value, isTotal } of rows) {
    const row = document.createElement("div");
    row.className = isTotal ? "receipt-row total" : "receipt-row";

    const labelEl = document.createElement("span");
    labelEl.textContent = label;

    const valueEl = document.createElement("span");
    valueEl.textContent = `Rp ${formatRupiah(value)}`;

    row.append(labelEl, valueEl);
    container.append(row);
  }
}

export function showMessage(element, text, isError) {
  element.textContent = text;
  element.classList.toggle("error", isError);
}

export function readPaidAmount(input) {
  const rawValue = input.value.trim();
  if (rawValue === "") {
    return NaN;
  }

  // Simpan hanya angka agar format seperti 54.340, 54,340, atau Rp 54.340 tetap terbaca sebagai rupiah.
  const digitsOnly = rawValue.replace(/\D/g, "");
  if (digitsOnly === "") {
    return NaN;
  }

  return Number(digitsOnly);
}
