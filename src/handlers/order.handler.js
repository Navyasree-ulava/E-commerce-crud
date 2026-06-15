import OrderService from '../services/order.service.js';

class OrderHandler {
  static async checkout(req, res, next) {
    try {
      const { customerName, customerEmail, shippingAddress } = req.body;
      const order = await OrderService.checkout({ customerName, customerEmail, shippingAddress });
      res.status(201).json({ 
        success: true, 
        message: "Order placed successfully! Thank you for shopping with us.", 
        data: order 
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req, res, next) {
    try {
      const orders = await OrderService.getAllOrders();
      res.json({ success: true, count: orders.length, data: orders });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const order = await OrderService.getOrderById(id);
      res.json({ success: true, data: order });
    } catch (error) {
      next(error);
    }
  }
}

export default OrderHandler;
