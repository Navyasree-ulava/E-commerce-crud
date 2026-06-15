import ProductService from '../services/product.service.js';

class ProductHandler {
  static async getAll(req, res, next) {
    try {
      const { category, search } = req.query;
      const products = await ProductService.getAllProducts({ category, search });
      res.json({ success: true, count: products.length, data: products });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const product = await ProductService.getProductById(id);
      res.json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const product = await ProductService.createProduct(req.body);
      res.status(201).json({ success: true, message: "Product created successfully", data: product });
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;
      const updatedProduct = await ProductService.updateProduct(id, req.body);
      res.json({ success: true, message: "Product updated successfully", data: updatedProduct });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;
      await ProductService.deleteProduct(id);
      res.json({ success: true, message: "Product deleted successfully" });
    } catch (error) {
      next(error);
    }
  }
}

export default ProductHandler;
