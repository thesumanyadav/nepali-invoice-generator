import { numberToNepaliWords, formatNPR } from "./nepali-number-words.js";

export function calculateInvoice(items, options = {}) {
  const clean = (items || []).map((item) => {
    const qty = Number(item.qty) || 0;
    const rate = Number(item.rate) || 0;
    return { name: String(item.name || ""), qty, rate, amount: round2(qty * rate) };
  });
  const subtotal = round2(clean.reduce((sum, i) => sum + i.amount, 0));
  const discountPercent = clamp(Number(options.discountPercent) || 0, 0, 100);
  const discount = round2((subtotal * discountPercent) / 100);
  const taxable = round2(subtotal - discount);
  const vatPercent = options.vat ? 13 : 0; // Nepal standard VAT rate
  const vat = round2((taxable * vatPercent) / 100);
  const total = round2(taxable + vat);
  return {
    items: clean, subtotal, discountPercent, discount,
    vatPercent, vat, total,
    totalInWords: numberToNepaliWords(Math.round(total)) + " रुपैयाँ मात्र",
    totalFormatted: formatNPR(total, { decimals: 2 }),
    subtotalFormatted: formatNPR(subtotal, { decimals: 2 }),
  };
}
function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
