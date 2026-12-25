import test from "node:test";
import assert from "node:assert/strict";
import { calculateInvoice } from "../src/invoice.js";

test("subtotal and total without VAT", () => {
  const r = calculateInvoice([{ name: "Website", qty: 1, rate: 25000 }, { name: "Logo", qty: 2, rate: 5000 }]);
  assert.equal(r.subtotal, 35000);
  assert.equal(r.total, 35000);
  assert.equal(r.totalFormatted, "Rs. 35,000.00");
});
test("discount then 13% VAT", () => {
  const r = calculateInvoice([{ name: "Service", qty: 1, rate: 10000 }], { discountPercent: 10, vat: true });
  assert.equal(r.discount, 1000);
  assert.equal(r.vat, 1170);
  assert.equal(r.total, 10170);
});
test("amount in Nepali words", () => {
  const r = calculateInvoice([{ name: "X", qty: 1, rate: 123456 }]);
  assert.equal(r.totalInWords, "एक लाख तेइस हजार चार सय छपन्न रुपैयाँ मात्र");
});
test("empty and invalid items are safe", () => {
  const r = calculateInvoice([{ name: "", qty: "abc", rate: null }]);
  assert.equal(r.total, 0);
});
