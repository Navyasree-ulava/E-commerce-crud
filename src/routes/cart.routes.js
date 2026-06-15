import express from 'express';
import CartHandler from '../handlers/cart.handler.js';

const router = express.Router();

// View current shopping cart items and totals
router.get('/', CartHandler.get);

// Add product to the shopping cart
router.post('/', CartHandler.add);

// Update quantity of a specific item in the cart
router.put('/:productId', CartHandler.update);

// Remove a specific product from the cart
router.delete('/:productId', CartHandler.remove);

// Empty the shopping cart
router.delete('/', CartHandler.clear);

export default router;
