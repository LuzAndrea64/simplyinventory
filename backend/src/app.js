// iniciar app
const express = require('express');
const cors = require('cors');
const app = express();
const initDb = require('./db/init');
const usersRouter = require('./routers/usersRouter');
const productsRouter = require('./routers/productsRouter');
const healthRouter = require('./routers/healthRouter');

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

// Rutas
app.get('/', (req, res) => {
  res.json({ message: 'Backend is running!', version: '1.0.0' });
});

app.use('/api', healthRouter);
app.use('/api/users', usersRouter);
app.use('/api/products', productsRouter);

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (e) {
    console.error('DB init failed:', e);
    process.exit(1);
  }
}

start();