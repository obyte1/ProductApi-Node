const express = require('express');
const Product = require('../Models/Product.model');
const auth = require('../Middleware/Auth.middleware');

const router = express.Router();

// All routes below require JWT
router.get('/', auth, async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.get('/:id', auth, async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

router.post('/', auth, async (req, res) => {
  const product = await Product.create({
    ...req.body,
    Createdby: req.user.email
  });
  res.status(201).json(product);
});

router.put('/:id', auth, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});

router.delete('/:id', auth, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted successfully' });
});

module.exports = router;
