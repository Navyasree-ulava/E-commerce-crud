import { db, generateId } from './db.js';

class OrderModel {
  static async create(orderData) {
    const newOrder = {
      id: generateId(),
      items: orderData.items.map(item => ({
        productId: item.productId,
        name: item.name,
        price: parseFloat(item.price),
        quantity: parseInt(item.quantity)
      })),
      totalAmount: parseFloat(orderData.totalAmount),
      customerName: orderData.customerName || "Guest User",
      customerEmail: orderData.customerEmail || "guest@example.com",
      shippingAddress: orderData.shippingAddress || "123 Main St",
      status: "Pending", // Pending, Processing, Shipped, Delivered, Cancelled
      createdAt: new Date().toISOString()
    };

    db.orders.push(newOrder);
    return { ...newOrder };
  }

  static async findMany() {
    return db.orders.map(order => ({ ...order }));
  }

  static async findById(id) {
    const order = db.orders.find(o => o.id === id);
    return order ? { ...order } : null;
  }
}

export default OrderModel;
