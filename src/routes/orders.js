const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// Create order (customer or dealer)
router.post('/', authMiddleware, orderController.createOrder);

// Get my orders
router.get('/', authMiddleware, orderController.getMyOrders);

// Admin routes
router.get('/all', authMiddleware, roleMiddleware(['admin']), orderController.getAllOrders);
router.put('/:id/status', authMiddleware, roleMiddleware(['admin']), orderController.updateOrderStatus);

module.exports = router;
