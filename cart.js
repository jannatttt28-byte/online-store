const express = require("express");
const router = express.Router();
const pool = require("../db");
const auth = require("../middleware/auth");
router.get("/", auth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT cart_items.id, products.id AS product_id,
              products.name, products.price,
              cart_items.quantity,
              products.price * cart_items.quantity AS subtotal
       FROM cart_items
       JOIN products ON cart_items.product_id = products.id
       WHERE cart_items.user_id = $1`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /cart - cart mein product add karna
router.post("/", auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || !quantity || quantity < 1) {
      return res.status(400).json({ error: "Invalid product or quantity" });
    }

    const result = await pool.query(
      `INSERT INTO cart_items (user_id, product_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, product_id)
       DO UPDATE SET quantity = cart_items.quantity + EXCLUDED.quantity
       RETURNING *`,
      [req.user.id, productId, quantity]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// PUT /cart/:productId - Update quantity
router.put("/:productId", auth, async (req, res) => {
  try {
    const { quantity } = req.body;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        error: "Invalid quantity"
      });
    }

    const result = await pool.query(
      `UPDATE cart_items
       SET quantity = $1
       WHERE user_id = $2 AND product_id = $3
       RETURNING *`,
      [quantity, req.user.id, req.params.productId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Cart item not found"
      });
    }

    res.json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.delete("/:productId", auth, async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM cart_items WHERE user_id = $1 AND product_id = $2",
      [req.user.id, req.params.productId]
    );

    res.json({ message: "Product removed from cart" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;