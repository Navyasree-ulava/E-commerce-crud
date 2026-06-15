import CartService from '../services/cart.service.js';

class CartHandler {
  static async get(req, res, next) {
    try {
      const cart = await CartService.getCart();
      res.json({ success: true, data: cart });
    } catch (error) {
      next(error);
    }
  }

  static async add(req, res, next) {
    try {
      const { productId, quantity } = req.body;
      if (!productId) {
        return res.status(400).json({ success: false, message: "productId is required" });
      }
      const addedItem = await CartService.addToCart(productId, quantity || 1);
      res.json({ success: true, message: "Item added to cart successfully", data: addedItem });
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { productId } = req.params;
      const { quantity } = req.body;

      if (quantity === undefined) {
        return res.status(400).json({ success: false, message: "quantity is required" });
      }

      const updatedItem = await CartService.updateCartItem(productId, quantity);
      res.json({ 
        success: true, 
        message: quantity === 0 ? "Item removed from cart" : "Cart item updated successfully", 
        data: updatedItem 
      });
    } catch (error) {
      next(error);
    }
  }

  static async remove(req, res, next) {
    try {
      const { productId } = req.params;
      await CartService.removeFromCart(productId);
      res.json({ success: true, message: "Item removed from cart successfully" });
    } catch (error) {
      next(error);
    }
  }

  static async clear(req, res, next) {
    try {
      await CartService.clearCart();
      res.json({ success: true, message: "Cart cleared successfully" });
    } catch (error) {
      next(error);
    }
  }
}

export default CartHandler;
