const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema(
  {
    company_name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    nit: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone_number: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
      minlength: 5,
    },
    status: {
      type: String,
      required: true,
      enum: ['ACTIVO', 'SUSPENDIDO', 'INACTIVO'],
    },
  },
  {
    timestamps: true,
    collection: 'providers',
  }
);

module.exports = mongoose.model('Provider', providerSchema);
