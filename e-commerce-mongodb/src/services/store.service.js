const storeModel = require("../models/store.model");

const createProduct = async (productData) => {
  if (!productData.name) {
    throw new Error("Product name is required");
  }
  if (productData.price == null) {
    throw new Error("Product price is required");
  }
  return await storeModel.createProduct(productData);
};

const getAllProducts = async () => {
  return await storeModel.getAllProducts();
};

const getProductById = async (id) => {
  return await storeModel.getProductById(id);
};

const updateProduct = async (id, data) => {
  return await storeModel.updateProduct(id, data);
};

const deleteProduct = async (id) => {
  return await storeModel.deleteProduct(id);
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
