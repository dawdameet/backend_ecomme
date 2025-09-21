const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// Get all products (accessible by all logged-in users)
router.get('/', authMiddleware, productController.getProducts);

// Admin routes
router.post('/', authMiddleware, roleMiddleware(['admin']), productController.createProduct);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), productController.updateProduct);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), productController.deleteProduct);

module.exports = router;
