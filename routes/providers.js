const express = require('express');
const Provider = require('../models/Provider');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

// CREATE - POST /api/providers
router.post('/', async (req, res) => {
  try {
    const { company_name, nit, email, phone_number, address, status } = req.body;

    if (!company_name || !nit || !email || !phone_number) {
      return res.status(400).json({ mensaje: 'company_name, nit, email y phone_number son obligatorios.' });
    }

    const nuevoProvider = new Provider({ company_name, nit, email, phone_number, address, status });
    await nuevoProvider.save();
    res.status(201).json({ mensaje: 'Proveedor creado correctamente.', provider: nuevoProvider });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear el proveedor.', error: error.message });
  }
});

// READ (todos) - GET /api/providers
router.get('/', async (_req, res) => {
  try {
    const providers = await Provider.find().sort({ createdAt: -1 });
    res.json(providers);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los proveedores.', error: error.message });
  }
});

// READ (uno) - GET /api/providers/:id
router.get('/:id', async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id);
    if (!provider) {
      return res.status(404).json({ mensaje: 'Proveedor no encontrado.' });
    }
    res.json(provider);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el proveedor.', error: error.message });
  }
});

// UPDATE - PUT /api/providers/:id
router.put('/:id', async (req, res) => {
  try {
    const { company_name, nit, email, phone_number, address, status } = req.body;

    const updateData = {};
    if (company_name !== undefined) updateData.company_name = company_name;
    if (nit !== undefined) updateData.nit = nit;
    if (email !== undefined) updateData.email = email;
    if (phone_number !== undefined) updateData.phone_number = phone_number;
    if (address !== undefined) updateData.address = address;
    if (status !== undefined) updateData.status = status;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ mensaje: 'No hay campos para actualizar.' });
    }

    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!provider) {
      return res.status(404).json({ mensaje: 'Proveedor no encontrado.' });
    }

    res.json({ mensaje: 'Proveedor actualizado correctamente.', provider });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar el proveedor.', error: error.message });
  }
});

// DELETE - DELETE /api/providers/:id
router.delete('/:id', async (req, res) => {
  try {
    const provider = await Provider.findByIdAndDelete(req.params.id);
    if (!provider) {
      return res.status(404).json({ mensaje: 'Proveedor no encontrado.' });
    }
    res.json({ mensaje: 'Proveedor eliminado correctamente.' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el proveedor.', error: error.message });
  }
});

module.exports = router;
