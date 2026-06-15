import CartModel from '../models/cart.model.js';
import ProductModel from '../models/product.model.js';

class CartService {
  static async getCart() {
    const rawItems = await CartModel.getItems();
    const items = [];
    let cartTotal = 0;

    for (const item of rawItems) {
      const product = await ProductModel.findById(item.productId);
      if (product) {
        const subtotal = Number((product.price * item.quantity).toFixed(2));
        items.push({
          productId: item.productId,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
          stock: product.stock,
          quantity: item.quantity,
          subtotal
        });
        cartTotal += subtotal;
      }
    }

    return {
      items,
      totalAmount: Number(cartTotal.toFixed(2)),
      totalItems: items.reduce((acc, item) => acc + item.quantity, 0)
    };
  }

  static async addToCart(productId, quantity = 1) {
    const product = await ProductModel.findById(productId);
    if (!product) {
      throw new Error(`Product with ID ${productId} not found`);
    }

    const qty = parseInt(quantity) || 1;
    if (qty <= 0) {
      throw new Error("Quantity must be greater than zero");
    }

    // Check existing cart items to determine current quantity
    const items = await CartModel.getItems();
    const existingItem = items.find(item => item.productId === productId);
    const newQty = (existingItem ? existingItem.quantity : 0) + qty;

    if (newQty > product.stock) {
      throw new Error(`Insufficient stock. Only ${product.stock} items available, and you already have ${existingItem ? existingItem.quantity : 0} in your cart.`);
    }

    return await CartModel.addItem(productId, qty);
  }

  static async updateCartItem(productId, quantity) {
    const product = await ProductModel.findById(productId);
    if (!product) {
      throw new Error(`Product with ID ${productId} not found`);
    }

    const qty = parseInt(quantity);
    if (isNaN(qty) || qty < 0) {
      throw new Error("Quantity must be a non-negative number");
    }

    if (qty === 0) {
      return await CartModel.removeItem(productId);
    }

    if (qty > product.stock) {
      throw new Error(`Insufficient stock. Only ${product.stock} items available.`);
    }

    return await CartModel.updateItem(productId, qty);
  }

  static async removeFromCart(productId) {
    const success = await CartModel.removeItem(productId);
    if (!success) {
      throw new Error(`Item with product ID ${productId} not found in cart`);
    }
    return success;
  }

  static async clearCart() {
    return await CartModel.clear();
  }
}

export default CartService;
