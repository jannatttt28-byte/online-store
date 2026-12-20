const express = require("express");
const router = express.Router();
const pool = require("../db");
router.get("/", async (req, res) => {
  try {
    const { search, category } = req.query;

    let query = `
      SELECT p.id, p.name, p.price, p.stock, p.description,
             p.category_id, c.name AS category
      FROM products p
      JOIN categories c ON p.category_id = c.id
      WHERE 1=1
    `;
    const values = [];

    if (search) {
      values.push(`%${search}%`);
      query += ` AND p.name ILIKE $${values.length}`;
    }

    if (category) {
      values.push(category);
      query += ` AND p.category_id = $${values.length}`;
    }

    query += " ORDER BY p.id";

    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name AS category
       FROM products p
       JOIN categories c ON p.category_id = c.id
       WHERE p.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;