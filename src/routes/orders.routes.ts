import { Router } from 'express';

const router = Router();

const orders = [
  {
    id: 1,
    product: 'Mechanical Keyboard',
    quantity: 2,
    totalPrice: 2400
  },
  {
    id: 2,
    product: 'Wireless Mouse',
    quantity: 1,
    totalPrice: 500
  }
];

router.get('/', (req, res) => {
  res.status(200).json({
    message: 'Orders retrieved successfully',
    data: orders
  });
});

export default router;