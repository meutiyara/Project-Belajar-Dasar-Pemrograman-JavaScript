function factorial(n) {
  // Validasi input: faktorial hanya untuk bilangan bulat positif atau nol
  if (n < 0) {
    throw new Error('Faktorial tidak terdefinisi untuk bilangan negatif');
  }

  // Kasus dasar: 0! dan 1! = 1
  if (n === 0 || n === 1) {
    return 1;
  }

  // Kasus rekursif: n! = n × (n - 1)!
  return n * factorial(n - 1);
}

// Jangan hapus kode di bawah ini!
export default factorial;
