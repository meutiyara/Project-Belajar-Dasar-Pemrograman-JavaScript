// orders.js

// Array untuk menyimpan semua pesanan
const orders = [];

// Fungsi untuk membuat ID unik
function generateUniqueId() {
  return '_' + Math.random().toString(36).substr(2, 9);
}

// Fungsi untuk menambah pesanan baru
function addOrder(customerName, items) {
  const id = generateUniqueId();

  // Hitung total harga
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  const newOrder = {
    id,
    customerName,
    items,
    totalPrice,
    status: 'Menunggu'
  };

  orders.push(newOrder);
}

// Fungsi untuk memperbarui status pesanan
function updateOrderStatus(orderId, newStatus) {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
  }
}

// Fungsi untuk menghitung total pendapatan dari pesanan yang sudah selesai
function calculateTotalRevenue() {
  return orders
    .filter(o => o.status === 'Selesai')
    .reduce((sum, o) => sum + o.totalPrice, 0);
}

// Fungsi untuk menghapus pesanan berdasarkan ID
function deleteOrder(orderId) {
  const index = orders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    orders.splice(index, 1);
  }
}

// === Contoh penggunaan ===

addOrder('Alice', [
  { name: 'Nasi Goreng', price: 20000 },
  { name: 'Teh Manis', price: 5000 }
]);

addOrder('Bob', [
  { name: 'Mie Goreng', price: 15000 },
  { name: 'Kopi', price: 10000 }
]);

console.log(orders);
/**
 * Output yang diharapkan:
 * [
 *   {
 *     id: '_someUniqueId1',
 *     customerName: 'Alice',
 *     items: [
 *       { name: 'Nasi Goreng', price: 20000 },
 *       { name: 'Teh Manis', price: 5000 }
 *     ],
 *     totalPrice: 25000,
 *     status: 'Menunggu'
 *   },
 *   {
 *     id: '_someUniqueId2',
 *     customerName: 'Bob',
 *     items: [
 *       { name: 'Mie Goreng', price: 15000 },
 *       { name: 'Kopi', price: 10000 }
 *     ],
 *     totalPrice: 25000,
 *     status: 'Menunggu'
 *   }
 * ]
 */

updateOrderStatus(orders[0].id, 'Diproses');
updateOrderStatus(orders[1].id, 'Selesai');

console.log(orders);
/**
 * Output yang diharapkan:
 * [
 *   { ... status: 'Diproses' },
 *   { ... status: 'Selesai' }
 * ]
 */

console.log(calculateTotalRevenue());
/**
 * Output yang diharapkan:
 * 25000
 */

deleteOrder(orders[0].id);

console.log(orders);
/**
 * Output yang diharapkan:
 * [
 *   { ... Bob's order ... }
 * ]
 */
