const pool = require('../db/mysql');
const bcrypt = require('bcrypt');



async function listUsers(req, res) {
  try {
    const [rows] = await pool.query('SELECT id, name, email FROM users ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Error listing users' });
  }
}

async function getUser(req, res) {
  const { id } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ error: 'User not found' });
    res.json(rows[0]);
  } catch (error) {
    console.error('Error getting user:', error);
    res.status(500).json({ error: 'Error getting user' });
  }
}

async function createUser(req, res) {
  const { name, email } = req.body || {};
  if (!name || !email) return res.status(400).json({ error: 'name and email are required' });
  try {
    const [result] = await pool.query('INSERT INTO users (name, email, pass) VALUES (?, ?, ?)', [name, email, 'default_password']);
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('Error creating user:', error);
    if (error && error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Error creating user' });
  }
}

async function updateUser(req, res) {
  const { id } = req.params;
  const { name, email } = req.body || {};
  if (!name && !email) return res.status(400).json({ error: 'Nothing to update' });
  try {
    const fields = [];
    const values = [];
    if (name) { fields.push('name = ?'); values.push(name); }
    if (email) { fields.push('email = ?'); values.push(email); }
    values.push(id);
    const [result] = await pool.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (error) {
    console.error('Error updating user:', error);
    if (error && error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Error updating user' });
  }
}

async function deleteUser(req, res) {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'User not found' });
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Error deleting user' });
  }
}

async function login(req, res) {
  const { name, pass } = req.body;

  try {
    const [results] = await pool.query('SELECT * FROM users WHERE name = ?', [name]);
    
    if (results.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    
    const user = results[0];
    const isPasswordValid = await bcrypt.compare(pass, user.pass);
    
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    
    return res.json({ 
      message: 'Login exitoso', 
      user: { 
        id: user.id, 
        name: user.name, 
        email: user.email 
      } 
    });
  } catch (error) {
    console.error('Error en login:', error);
    return res.status(500).json({ error: 'Error del servidor' });
  }
}

async function signup(req, res) {
  const { name, email, pass } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(pass, 10);
    await pool.query('INSERT INTO users (name, email, pass) VALUES (?, ?, ?)', [name, email, hashedPassword]);
    res.status(201).json({ message: 'Usuario creado exitosamente', name, email });
  } catch (error) {
    console.error('Error creando usuario:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'El usuario o email ya existe' });
    }
    res.status(500).json({ error: 'Error creando usuario' });
  }
}

module.exports = { listUsers, getUser, createUser, updateUser, deleteUser, login, signup };

