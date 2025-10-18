import test from "node:test";
import assert from "node:assert";
import sum from "./index.js";

// ✅ Kasus normal: dua bilangan positif
test("menjumlahkan dua bilangan positif dengan benar", () => {
  assert.strictEqual(sum(2, 3), 5);
  assert.strictEqual(sum(0, 5), 5);
  assert.strictEqual(sum(10, 0), 10);
});

// ✅ Kasus negatif: salah satu bukan number
test("mengembalikan 0 jika salah satu argumen bukan number", () => {
  assert.strictEqual(sum("a", 3), 0);
  assert.strictEqual(sum(4, "b"), 0);
  assert.strictEqual(sum(undefined, 1), 0);
  assert.strictEqual(sum(2, null), 0);
  assert.strictEqual(sum(true, 2), 0);
});

// ✅ Kasus negatif: salah satu bilangan negatif
test("mengembalikan 0 jika salah satu argumen negatif", () => {
  assert.strictEqual(sum(-1, 5), 0);
  assert.strictEqual(sum(3, -2), 0);
  assert.strictEqual(sum(-4, -6), 0);
});

// ✅ Kasus campuran: desimal positif
test("menjumlahkan bilangan desimal positif dengan benar", () => {
  assert.strictEqual(sum(2.5, 3.1), 5.6);
});

// ✅ Kasus batas: keduanya nol
test("mengembalikan 0 jika kedua argumen 0", () => {
  assert.strictEqual(sum(0, 0), 0);
});
