import express from 'express';
import OrderHandler from '../handlers/order.handler.js';

const router = express.Router();

// Place order (checkout current cart)
router.post('/checkout', OrderHandler.checkout);

// Get list of all orders
router.get('/', OrderHandler.getAll);

// Get specific order details
router.get('/:id', OrderHandler.getById);

export default router;
