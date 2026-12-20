const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/products", require("./routes/products"));
app.use("/categories", require("./routes/categories"));
app.use("/auth", require("./routes/auth"));
app.use("/cart", require("./routes/cart"));
app.use("/orders", require("./routes/orders"));
app.get("/", (req, res) => {
  res.send("Online Store API is running");
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT COUNT(*) FROM products");
    res.json({ message: "Database connected", products: result.rows[0].count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});