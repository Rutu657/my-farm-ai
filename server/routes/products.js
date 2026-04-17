const express = require('express');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const { category, location } = req.query;
    let query = {};
    if (category) query.category = category;
    if (location) query.location = new RegExp(location, 'i');

    const products = await Product.find(query).populate('farmer', 'name');
    res.json(products);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Add product (Farmer only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'farmer') {
    return res.status(403).json({ message: 'Access denied. Farmers only.' });
  }

  try {
    const { name, description, category, price, quantity, unit, image, location } = req.body;

    // AI Price Suggestion Logic (Simulation)
    const basePrice = parseFloat(price);
    const aiSuggestedPrice = (basePrice * (0.95 + Math.random() * 0.1)).toFixed(2);
    const demandLevels = ['Low', 'Medium', 'High'];
    const demandLevel = demandLevels[Math.floor(Math.random() * demandLevels.length)];

    const newProduct = new Product({
      farmer: req.user.id,
      name,
      description,
      category,
      price,
      quantity,
      unit,
      image,
      location,
      aiSuggestedPrice,
      demandLevel
    });

    const product = await newProduct.save();
    res.json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get farmer listings
router.get('/my-listings', auth, async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user.id });
    res.json(products);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
