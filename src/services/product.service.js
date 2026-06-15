import ProductModel from '../models/product.model.js';

class ProductService {
  static async getAllProducts(filters) {
    return await ProductModel.findMany(filters);
  }

  static async getProductById(id) {
    const product = await ProductModel.findById(id);
    if (!product) {
      throw new Error(`Product with ID ${id} not found`);
    }
    return product;
  }

  static async createProduct(productData) {
    if (!productData.name || !productData.price) {
      throw new Error("Product name and price are required");
    }
    if (parseFloat(productData.price) < 0) {
      throw new Error("Product price cannot be negative");
    }
    if (parseInt(productData.stock) < 0) {
      throw new Error("Product stock cannot be negative");
    }
    return await ProductModel.create(productData);
  }

  static async updateProduct(id, updateData) {
    // Check if product exists first
    await this.getProductById(id);

    if (updateData.price !== undefined && parseFloat(updateData.price) < 0) {
      throw new Error("Product price cannot be negative");
    }
    if (updateData.stock !== undefined && parseInt(updateData.stock) < 0) {
      throw new Error("Product stock cannot be negative");
    }

    return await ProductModel.update(id, updateData);
  }

  static async deleteProduct(id) {
    await this.getProductById(id);
    return await ProductModel.delete(id);
  }
}

export default ProductService;
