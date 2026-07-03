require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const rolesRoutes = require('./routes/roles');
const providersRoutes = require('./routes/providers');

const app = express();

// Middlewares generales
app.use(cors());
app.use(express.json());

// Conexión a la base de datos
connectDB();

// Ruta de prueba
app.get('/', (_req, res) => {
  res.json({ mensaje: 'API funcionando correctamente 🚀' });
});

// Rutas
app.use('/api/auth', authRoutes); // públicas: /register y /login
app.use('/api/users', usersRoutes); // protegidas: requieren token
app.use('/api/roles', rolesRoutes); // protegidas: requieren token
app.use('/api/providers', providersRoutes); // protegidas: requieren token

// Manejo de rutas no encontradas
app.use((_req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
