
import { Router } from 'express';
import { Product } from '../types/domain.types';

const router = Router();

let products: Product[] = [
  {
    id: 101,
    name: 'Mechanical Keyboard',
    category: 'Peripherals',
    unitPrice: 1200
  },
  {
    id: 102,
    name: 'Wireless Mouse',
    category: 'Peripherals',
    unitPrice: 500
  },
  {
    id: 103,
    name: 'USB-C Hub',
    category: 'Accessories',
    unitPrice: 800
  }
];

// GET all products with category filter
router.get('/', (req, res) => {
  const { category } = req.query;

  const result = category
    ? products.filter(
        (p) =>
          p.category.toLowerCase() ===
          String(category).toLowerCase()
      )
    : products;

  res.status(200).json(result);
});

// GET product by ID
router.get('/:id', (req, res) => {
  const product = products.find(
    (p) => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  res.status(200).json(product);
});

// POST new product
router.post('/', (req, res) => {
  const { name, category, unitPrice } = req.body;

  if (
    !name ||
    !category ||
    typeof unitPrice !== 'number' ||
    unitPrice <= 0
  ) {
    return res.status(400).json({
      message: 'Invalid product information'
    });
  }

  const newProduct: Product = {
    id: products.length
      ? Math.max(...products.map((p) => p.id)) + 1
      : 101,
    name,
    category,
    unitPrice
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

// PUT update product
router.put('/:id', (req, res) => {
  const product = products.find(
    (p) => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  const { name, category, unitPrice } = req.body;

  if (
    !name ||
    !category ||
    typeof unitPrice !== 'number' ||
    unitPrice <= 0
  ) {
    return res.status(400).json({
      message: 'Invalid product information'
    });
  }

  product.name = name;
  product.category = category;
  product.unitPrice = unitPrice;

  res.status(200).json(product);
});

// DELETE product
router.delete('/:id', (req, res) => {
  const index = products.findIndex(
    (p) => p.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  products.splice(index, 1);

  res.status(200).json({
    message: 'Product deleted successfully'
  });
});

export default router;
