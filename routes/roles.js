const express = require('express');
const Role = require('../models/Role');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

// CREATE - POST /api/roles
router.post('/', async (req, res) => {
  try {
    const { name, status } = req.body;

    if (!name) {
      return res.status(400).json({ mensaje: 'El campo name es obligatorio.' });
    }

    const nuevoRole = new Role({ name, status });
    await nuevoRole.save();
    res.status(201).json({ mensaje: 'Rol creado correctamente.', role: nuevoRole });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear el rol.', error: error.message });
  }
});

// READ (todos) - GET /api/roles
router.get('/', async (_req, res) => {
  try {
    const roles = await Role.find();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los roles.', error: error.message });
  }
});

// READ (uno) - GET /api/roles/:id
router.get('/:id', async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role) {
      return res.status(404).json({ mensaje: 'Rol no encontrado.' });
    }
    res.json(role);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el rol.', error: error.message });
  }
});

// UPDATE - PUT /api/roles/:id
router.put('/:id', async (req, res) => {
  try {
    const { name, status } = req.body;

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (status !== undefined) updateData.status = status;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ mensaje: 'No hay campos para actualizar.' });
    }

    const role = await Role.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!role) {
      return res.status(404).json({ mensaje: 'Rol no encontrado.' });
    }

    res.json({ mensaje: 'Rol actualizado correctamente.', role });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar el rol.', error: error.message });
  }
});

// DELETE - DELETE /api/roles/:id
router.delete('/:id', async (req, res) => {
  try {
    const role = await Role.findByIdAndDelete(req.params.id);
    if (!role) {
      return res.status(404).json({ mensaje: 'Rol no encontrado.' });
    }
    res.json({ mensaje: 'Rol eliminado correctamente.' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el rol.', error: error.message });
  }
});

module.exports = router;
