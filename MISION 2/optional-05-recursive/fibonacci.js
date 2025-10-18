function fibonacci(n) {
  // Validasi input
  if (n < 0) {
    throw new Error('Fibonacci tidak terdefinisi untuk bilangan negatif');
  }

  // Kasus dasar:
  // Jika n = 0 → 0
  // Jika n = 1 → 1
  if (n === 0) return 0;
  if (n === 1) return 1;

  // Kasus rekursif:
  // Rumus: F(n) = F(n - 1) + F(n - 2)
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
