import { db, generateId } from './db.js';

class ProductModel {
  static async findMany(filters = {}) {
    let result = [...db.products];

    if (filters.category) {
      result = result.filter(p => p.category.toLowerCase() === filters.category.toLowerCase());
    }

    if (filters.search) {
      const query = filters.search.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    return result;
  }

  static async findById(id) {
    const product = db.products.find(p => p.id === id);
    return product ? { ...product } : null;
  }

  static async create(productData) {
    const newProduct = {
      id: generateId(),
      name: productData.name,
      description: productData.description || "",
      price: parseFloat(productData.price) || 0,
      category: productData.category || "General",
      stock: parseInt(productData.stock) || 0,
      imageUrl: productData.imageUrl || "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80"
    };

    db.products.push(newProduct);
    return { ...newProduct };
  }

  static async update(id, updateData) {
    const index = db.products.findIndex(p => p.id === id);
    if (index === -1) return null;

    db.products[index] = {
      ...db.products[index],
      ...updateData,
      id // prevent id changing
    };

    // Ensure types are correct
    if (updateData.price !== undefined) db.products[index].price = parseFloat(updateData.price);
    if (updateData.stock !== undefined) db.products[index].stock = parseInt(updateData.stock);

    return { ...db.products[index] };
  }

  static async delete(id) {
    const index = db.products.findIndex(p => p.id === id);
    if (index === -1) return false;

    db.products.splice(index, 1);
    return true;
  }
}

export default ProductModel;
