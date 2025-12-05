const express = require('express');
const pool = require('../db/mysql');

const router = express.Router();

// Health check básico
router.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Ping a la base de datos
router.get('/db/ping', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok');
    res.json({ ok: rows && rows[0] && rows[0].ok === 1 });
  } catch (err) {
    console.error('DB ping error:', err.message);
    res.status(500).json({ error: 'DB connection failed' });
  }
});

// Estado completo de la base de datos
router.get('/db/status', async (req, res) => {
  try {
    const [version] = await pool.query('SELECT VERSION() as version');
    const [tables] = await pool.query('SHOW TABLES');
    res.json({ 
      connected: true, 
      version: version[0].version,
      tables: tables.map(row => Object.values(row)[0]),
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('DB status error:', err.message);
    res.status(500).json({ 
      connected: false, 
      error: 'DB connection failed',
      timestamp: new Date().toISOString()
    });
  }
});

module.exports = router;
