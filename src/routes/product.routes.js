import express from 'express';
import ProductHandler from '../handlers/product.handler.js';

const router = express.Router();

// Get all products / filter products
router.get('/', ProductHandler.getAll);

// Get single product details
router.get('/:id', ProductHandler.getById);

// Create a new product
router.post('/', ProductHandler.create);

// Update a product's details / stock
router.put('/:id', ProductHandler.update);

// Delete a product
router.delete('/:id', ProductHandler.delete);

export default router;
