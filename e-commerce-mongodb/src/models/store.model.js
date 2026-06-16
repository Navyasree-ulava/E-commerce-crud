const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const storeCollection = () => getDB().collection("products");

const createProduct = async (productData) => {
  return await storeCollection().insertOne(productData);
};

const getAllProducts = async () => {
  return await storeCollection().find().toArray();
};

const getProductById = async (id) => {
  return await storeCollection().findOne({ _id: new ObjectId(id) });
};

const updateProduct = async (id, data) => {
  return await storeCollection().updateOne(
    { _id: new ObjectId(id) },
    { $set: data },
  );
};

const deleteProduct = async (id) => {
  return await storeCollection().deleteOne({ _id: new ObjectId(id) });
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
