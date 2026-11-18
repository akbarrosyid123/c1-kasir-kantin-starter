/**
 * File: src/main.js
 * Tujuan: menyambungkan state, logika, tampilan, dan event aplikasi kasir.
 */

import { MENU_ITEMS } from "./menu.js";
import { calculateReceipt, calculateChange, buildCartLines, isValidAmount } from "./logic.js";
import { renderMenu, renderCart, renderReceipt, showMessage, readPaidAmount, formatRupiah } from "./ui.js";

const state = { cart: {} };

const menuEl = document.querySelector("#menu");
const cartEl = document.querySelector("#cart");
const receiptEl = document.querySelector("#receipt");
const paidInput = document.querySelector("#paidInput");
const payButton = document.querySelector("#payButton");
const messageEl = document.querySelector("#message");

function render() {
  const lines = buildCartLines(state.cart, MENU_ITEMS);
  renderCart(cartEl, lines);

  const receipt = calculateReceipt(lines);
  renderReceipt(receiptEl, receipt);
}

menuEl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='add']");
  if (!button) {
    return;
  }

  const id = button.closest(".menu-item")?.dataset.id;
  if (!id) {
    return;
  }

  state.cart[id] = (state.cart[id] || 0) + 1;
  showMessage(messageEl, "", false);
  render();
});

payButton.addEventListener("click", () => {
  const lines = buildCartLines(state.cart, MENU_ITEMS);
  if (lines.length === 0) {
    showMessage(messageEl, "Keranjang kosong.", true);
    return;
  }

  const receipt = calculateReceipt(lines);
  const paidAmount = readPaidAmount(paidInput);
  if (!isValidAmount(paidAmount)) {
    showMessage(messageEl, "Masukkan jumlah uang yang valid.", true);
    return;
  }

  const result = calculateChange(receipt.total, paidAmount);
  if (!result.isEnough) {
    showMessage(messageEl, `Uang kurang Rp ${formatRupiah(result.shortage)}.`, true);
    return;
  }

  showMessage(messageEl, `Kembalian Rp ${formatRupiah(result.change)}. Terima kasih!`, false);
  state.cart = {};
  paidInput.value = "";
  render();
});

renderMenu(menuEl, MENU_ITEMS);
render();
