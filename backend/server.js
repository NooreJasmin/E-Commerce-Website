const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

const Order = require("./models/Order");
const Cart = require("./models/Cart");

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  })
);
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/cart", cartRoutes);

app.post("/orders", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();

    await Cart.deleteMany({});

    res.json({
      success: true,
      message: "Order placed successfully"
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
});

app.get("/orders/:email", async (req, res) => {
  try {
    const orders = await Order.find({
      userEmail: req.params.email
    });

    res.json(orders);
  } catch (error) {
    res.json([]);
  }
});

app.get("/all-orders", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.json([]);
  }
});

mongoose
  .connect("mongodb://127.0.0.1:27017/mobileStore")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});