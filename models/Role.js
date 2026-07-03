const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      default: 'ACTIVO',
    },
  },
  {
    collection: 'roles',
  }
);

module.exports = mongoose.model('Role', roleSchema);
