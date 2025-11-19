const express = require('express');
const router = express.Router();
let products = require('../data/products.data');
const validateProduct = require('../middlewares/validateProduct');

// ========== CRASH TEST MUST BE FIRST ==========
router.get('/crash/test', (req, res) => {
  throw new Error('Simulated crash');
});

// ========== GET all ==========
router.get('/', (req, res) => {
  res.json({ success: true, message: "List Products", data: products });
});

// ========== GET by ID ==========
router.get('/:id', (req, res) => {
  const product = products.find((p) => p.id == req.params.id);
  if (!product)
    return res.status(404).json({ success: false, message: 'Product not found' });

  res.json({ success: true, data: product });
});

// ========== POST new (with validation) ==========
router.post('/', validateProduct, (req, res) => {
  const newProduct = { id: products.length + 1, ...req.body };
  products.push(newProduct);

  res.status(201).json({
    success: true,
    message: "Product added",
    data: newProduct,
  });
});

// ========== PUT update (with validation) ==========
router.put('/:id', validateProduct, (req, res) => {
  const index = products.findIndex((p) => p.id == req.params.id);
  if (index === -1)
    return res.status(404).json({ success: false, message: 'Product not found' });

  products[index] = { ...products[index], ...req.body };

  res.json({
    success: true,
    message: "Product updated",
    data: products[index],
  });
});

// ========== PATCH partial update ==========
router.patch('/:id', (req, res) => {
  const product = products.find((p) => p.id == req.params.id);
  if (!product)
    return res.status(404).json({ success: false, message: 'Product not found' });

  Object.assign(product, req.body);

  res.json({
    success: true,
    message: "Product partially updated",
    data: product,
  });
});

// ========== DELETE ==========
router.delete('/:id', (req, res) => {
  const index = products.findIndex((p) => p.id == req.params.id);
  if (index === -1)
    return res.status(404).json({ success: false, message: 'Product not found' });

  products.splice(index, 1);
  res.status(204).end();
});

module.exports = router;
