/**
 * Middleware de validación para usuarios
 */

const validateLogin = (req, res, next) => {
  const { name, pass } = req.body;
  
  if (!name || !pass) {
    return res.status(400).json({ 
      error: 'Nombre y contraseña son requeridos' 
    });
  }
  
  if (typeof name !== 'string' || typeof pass !== 'string') {
    return res.status(400).json({ 
      error: 'Formato de datos inválido' 
    });
  }
  
  if (name.trim().length < 3) {
    return res.status(400).json({ 
      error: 'El nombre debe tener al menos 3 caracteres' 
    });
  }
  
  if (pass.length < 6) {
    return res.status(400).json({ 
      error: 'La contraseña debe tener al menos 6 caracteres' 
    });
  }
  
  next();
};

const validateSignup = (req, res, next) => {
  const { name, email, pass } = req.body;
  
  if (!name || !email || !pass) {
    return res.status(400).json({ 
      error: 'Todos los campos son requeridos' 
    });
  }
  
  if (typeof name !== 'string' || typeof email !== 'string' || typeof pass !== 'string') {
    return res.status(400).json({ 
      error: 'Formato de datos inválido' 
    });
  }
  
  if (name.trim().length < 3) {
    return res.status(400).json({ 
      error: 'El nombre debe tener al menos 3 caracteres' 
    });
  }
  
  // Validación básica de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      error: 'Email inválido' 
    });
  }
  
  if (pass.length < 6) {
    return res.status(400).json({ 
      error: 'La contraseña debe tener al menos 6 caracteres' 
    });
  }
  
  next();
};

const validateUserId = (req, res, next) => {
  const { id } = req.params;
  
  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({ 
      error: 'ID de usuario inválido' 
    });
  }
  
  next();
};

const validateUserUpdate = (req, res, next) => {
  const { name, email } = req.body;
  
  if (!name && !email) {
    return res.status(400).json({ 
      error: 'Debe proporcionar al menos un campo para actualizar' 
    });
  }
  
  if (name && (typeof name !== 'string' || name.trim().length < 3)) {
    return res.status(400).json({ 
      error: 'El nombre debe tener al menos 3 caracteres' 
    });
  }
  
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        error: 'Email inválido' 
      });
    }
  }
  
  next();
};

module.exports = {
  validateLogin,
  validateSignup,
  validateUserId,
  validateUserUpdate
};
