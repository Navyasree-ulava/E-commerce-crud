import { db } from './db.js';

class CartModel {
  static async getItems() {
    return [...db.cart];
  }

  static async addItem(productId, quantity = 1) {
    const qty = parseInt(quantity) || 1;
    const existingIndex = db.cart.findIndex(item => item.productId === productId);

    if (existingIndex > -1) {
      db.cart[existingIndex].quantity += qty;
      return { ...db.cart[existingIndex] };
    } else {
      const newItem = { productId, quantity: qty };
      db.cart.push(newItem);
      return { ...newItem };
    }
  }

  static async updateItem(productId, quantity) {
    const qty = parseInt(quantity);
    if (qty <= 0) {
      return this.removeItem(productId);
    }

    const index = db.cart.findIndex(item => item.productId === productId);
    if (index === -1) return null;

    db.cart[index].quantity = qty;
    return { ...db.cart[index] };
  }

  static async removeItem(productId) {
    const index = db.cart.findIndex(item => item.productId === productId);
    if (index === -1) return false;

    db.cart.splice(index, 1);
    return true;
  }

  static async clear() {
    db.cart = [];
    return true;
  }
}

export default CartModel;
