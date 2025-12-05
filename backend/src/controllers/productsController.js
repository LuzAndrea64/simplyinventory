const pool = require('../db/mysql');

async function listProducts(req, res) {
  try {
    const { userId } = req.query;
    if (userId) {
      const [rows] = await pool.query('SELECT * FROM products WHERE user_id = ? ORDER BY id DESC', [userId]);
      return res.json(rows);
    }
    const [rows] = await pool.query('SELECT * FROM products ORDER BY id DESC');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: 'Error listing products' });
  }
}

async function getProduct(req, res) {
  const { id } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Product not found' });
    res.json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: 'Error getting product' });
  }
}

async function createProduct(req, res) {
  const { user_id, name, price } = req.body || {};
  if (!user_id || !name) return res.status(400).json({ error: 'user_id and name are required' });
  const priceVal = price == null ? 0 : Number(price);
  try {
    const [userRows] = await pool.query('SELECT id FROM users WHERE id = ?', [user_id]);
    if (!userRows.length) return res.status(400).json({ error: 'Invalid user_id' });
    const [result] = await pool.query(
      'INSERT INTO products (user_id, name, price) VALUES (?, ?, ?)',
      [user_id, name, isFinite(priceVal) ? priceVal : 0]
    );
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: 'Error creating product' });
  }
}

async function updateProduct(req, res) {
  const { id } = req.params;
  const { user_id, name, price } = req.body || {};
  if (!user_id && !name && price == null) return res.status(400).json({ error: 'Nothing to update' });
  try {
    const fields = [];
    const values = [];
    if (user_id) {
      const [userRows] = await pool.query('SELECT id FROM users WHERE id = ?', [user_id]);
      if (!userRows.length) return res.status(400).json({ error: 'Invalid user_id' });
      fields.push('user_id = ?'); values.push(user_id);
    }
    if (name) { fields.push('name = ?'); values.push(name); }
    if (price != null) { fields.push('price = ?'); values.push(Number(price)); }
    values.push(id);
    const [result] = await pool.query(`UPDATE products SET ${fields.join(', ')} WHERE id = ?`, values);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: 'Error updating product' });
  }
}

async function deleteProduct(req, res) {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found' });
    res.status(204).end();
  } catch (e) {
    res.status(500).json({ error: 'Error deleting product' });
  }
}

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct };
