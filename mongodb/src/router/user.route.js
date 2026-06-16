const express = require("express");
const userHandler = require("../handlers/user.handler");
const router = express.Router();
router.post("/", userHandler.createUser);
router.get("/", userHandler.getAllUsers);
router.get("/:id", userHandler.getUserById);
router.put("/:id", userHandler.updateUser);
router.delete("/:id", userHandler.deleteUser);
module.exports = router;
