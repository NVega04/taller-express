const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', async (_req, res) => {
  try {
    const usuarios = await User.find().sort({ createdAt: -1 });
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los usuarios.', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const usuario = await User.findById(req.params.id);
    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado.' });
    }
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el usuario.', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { first_name, last_name, email, password, role_id, status, phone_number } = req.body;

    const updateData = {};
    if (first_name !== undefined) updateData.first_name = first_name;
    if (last_name !== undefined) updateData.last_name = last_name;
    if (role_id !== undefined) updateData.role_id = role_id;
    if (status !== undefined) updateData.status = status;
    if (phone_number !== undefined) updateData.phone_number = phone_number;

    if (email !== undefined) {
      const existe = await User.findOne({ email, _id: { $ne: req.params.id } });
      if (existe) {
        return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email.' });
      }
      updateData.email = email;
    }

    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password_hash = await bcrypt.hash(password, salt);
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ mensaje: 'No hay campos para actualizar.' });
    }

    const usuario = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado.' });
    }

    res.json({ mensaje: 'Usuario actualizado correctamente.', usuario });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar usuario.', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const usuario = await User.findByIdAndDelete(req.params.id);
    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado.' });
    }
    res.json({ mensaje: 'Usuario eliminado correctamente.' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar usuario.', error: error.message });
  }
});

module.exports = router;
