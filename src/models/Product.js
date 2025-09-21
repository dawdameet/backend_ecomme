const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  image: { type: String }, // URL or path
  prices: {
    retail: { type: Number, required: true },
    dealer: { type: Number, required: true }
  },
  stock: { type: Number, default: 0 },
  category: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
