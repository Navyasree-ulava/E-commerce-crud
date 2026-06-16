const express = require("express");
const app = express();
const { connectDB } = require("./config/db");

const userRoutes = require("./router/user.route");

// Initialize database
connectDB().catch((err) => console.error("DB Connection Error:", err));

// Middleware
app.use(express.json());

// Routes
app.use("/users", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Server is running...");
});

module.exports = app;
