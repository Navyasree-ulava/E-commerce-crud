import OrderModel from '../models/order.model.js';
import CartService from './cart.service.js';
import ProductModel from '../models/product.model.js';

class OrderService {
  static async checkout(checkoutData) {
    const cart = await CartService.getCart();

    if (cart.items.length === 0) {
      throw new Error("Cannot place an order with an empty cart");
    }

    const { customerName, customerEmail, shippingAddress } = checkoutData;
    if (!customerName || !customerEmail || !shippingAddress) {
      throw new Error("Customer name, email, and shipping address are required for checkout");
    }

    // Double-check stock and prepare updates
    const stockUpdates = [];
    for (const item of cart.items) {
      const product = await ProductModel.findById(item.productId);
      if (!product) {
        throw new Error(`Product ${item.name} is no longer available`);
      }
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}. Only ${product.stock} items available.`);
      }
      stockUpdates.push({
        id: product.id,
        newStock: product.stock - item.quantity
      });
    }

    // Apply stock updates (deducting stock)
    for (const update of stockUpdates) {
      await ProductModel.update(update.id, { stock: update.newStock });
    }

    // Create order
    const order = await OrderModel.create({
      items: cart.items,
      totalAmount: cart.totalAmount,
      customerName,
      customerEmail,
      shippingAddress
    });

    // Clear shopping cart
    await CartService.clearCart();

    return order;
  }

  static async getAllOrders() {
    return await OrderModel.findMany();
  }

  static async getOrderById(id) {
    const order = await OrderModel.findById(id);
    if (!order) {
      throw new Error(`Order with ID ${id} not found`);
    }
    return order;
  }
}

export default OrderService;
