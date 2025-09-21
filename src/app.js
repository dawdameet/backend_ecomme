const cors = require('cors');

// Allow requests from any origin (for testing)


require('dotenv').config();
const express = require('express');
const connectDB = require('../config/db');

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
// Connect to MongoDB
connectDB();

// Routes
app.use('/auth', authRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

// Default route
app.get('/', (req, res) => res.send('Ecommerce Backend API is running'));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
