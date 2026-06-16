const express = require("express");
const storeHandler = require("../handlers/store.handler");
const router = express.Router();

router.post("/", storeHandler.createProduct);
router.get("/", storeHandler.getAllProducts);
router.get("/:id", storeHandler.getProductById);
router.put("/:id", storeHandler.updateProduct);
router.delete("/:id", storeHandler.deleteProduct);

module.exports = router;
