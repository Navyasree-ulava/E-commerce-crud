const express = require("express");
const app = express();
const { connectDB } = require("./config/db");

const storeRoutes = require("./router/store.route");

connectDB().catch((err) => console.error("DB Connection Error:", err));

app.use(express.json());
app.use("/products", storeRoutes);

app.get("/", (req, res) => {
  res.send("E-commerce store API is running...");
});

module.exports = app;
