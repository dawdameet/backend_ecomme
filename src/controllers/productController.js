const Product = require('../models/Product');

// Get all products (role-based pricing)
const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    const result = products.map(prod => {
      const price =
        req.user && req.user.role === 'dealer'
          ? prod.prices.dealer
          : prod.prices.retail;

      return {
        id: prod._id,
        name: prod.name,
        description: prod.description,
        image: prod.image,
        price,
        stock: prod.stock,
        category: prod.category
      };
    });

    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Add new product (admin only)
const createProduct = async (req, res) => {
  try {
    const { name, description, image, prices, stock, category } = req.body;

    const product = await Product.create({ name, description, image, prices, stock, category });

    res.status(201).json({ message: 'Product created', product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update product (admin only)
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findByIdAndUpdate(id, updates, { new: true });

    if (!product) return res.status(404).json({ message: 'Product not found' });

    res.status(200).json({ message: 'Product updated', product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete product (admin only)
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) return res.status(404).json({ message: 'Product not found' });

    res.status(200).json({ message: 'Product deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };
