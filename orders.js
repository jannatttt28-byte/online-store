const express = require("express");
const router = express.Router();
const pool = require("../db");
const auth = require("../middleware/auth");
router.post("/", auth, async (req, res) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const cart = await client.query(
      `SELECT cart_items.product_id, cart_items.quantity,
              products.price
       FROM cart_items
       JOIN products ON cart_items.product_id = products.id
       WHERE cart_items.user_id = $1`,
      [req.user.id]
    );

    if (cart.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(400).json({ error: "Cart is empty" });
    }

    const total = cart.rows.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0
    );

    const order = await client.query(
      `INSERT INTO orders (user_id, total, status)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [req.user.id, total, "Confirmed"]
    );

    const orderId = order.rows[0].id;

    for (const item of cart.rows) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price)
         VALUES ($1, $2, $3, $4)`,
        [orderId, item.product_id, item.quantity, item.price]
      );
    }

    await client.query(
      "DELETE FROM cart_items WHERE user_id = $1",
      [req.user.id]
    );

    await client.query("COMMIT");

    res.status(201).json({
      message: "Order placed successfully",
      order: order.rows[0],
    });
  } catch (err) {
    await client.query("ROLLBACK");
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM orders WHERE user_id = $1 ORDER BY id DESC",
      [req.user.id]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;