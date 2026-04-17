const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const router = express.Router();

// Place order
router.post('/', auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    if (product.quantity < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    const totalPrice = product.price * quantity;
    const order = new Order({
      product: productId,
      buyer: req.user.id,
      farmer: product.farmer,
      quantity,
      totalPrice
    });

    await order.save();

    // Update stock
    product.quantity -= quantity;
    await product.save();

    res.json(order);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Get orders (Buyer/Farmer)
router.get('/', auth, async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'buyer') query.buyer = req.user.id;
    else query.farmer = req.user.id;

    const orders = await Order.find(query)
      .populate('product', 'name price')
      .populate('buyer', 'name email')
      .populate('farmer', 'name');
    res.json(orders);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
