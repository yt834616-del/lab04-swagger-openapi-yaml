
import { Router } from 'express';
import { Customer } from '../types/domain.types';

const router = Router();

let customers: Customer[] = [
  {
    id: 1,
    fullName: 'Somchai',
    email: 'somchai@uni.ac.th',
    phone: '0812345678'
  },
  {
    id: 2,
    fullName: 'Narin',
    email: 'narin@uni.ac.th',
    phone: '0898765432'
  }
];

// GET all customers
router.get('/', (req, res) => {
  res.status(200).json(customers);
});

// GET customer by ID
router.get('/:id', (req, res) => {
  const customer = customers.find(
    (c) => c.id === Number(req.params.id)
  );

  if (!customer) {
    return res.status(404).json({
      message: 'Customer not found'
    });
  }

  res.status(200).json(customer);
});

// POST new customer
router.post('/', (req, res) => {
  const { fullName, email, phone } = req.body;

  if (
    !fullName ||
    fullName.trim().length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')
  ) {
    return res.status(400).json({
      message: 'Invalid customer information'
    });
  }

  const newCustomer: Customer = {
    id: customers.length
      ? Math.max(...customers.map((c) => c.id)) + 1
      : 1,
    fullName,
    email,
    phone
  };

  customers.push(newCustomer);

  res.status(201).json(newCustomer);
});

// PUT update customer
router.put('/:id', (req, res) => {
  const customer = customers.find(
    (c) => c.id === Number(req.params.id)
  );

  if (!customer) {
    return res.status(404).json({
      message: 'Customer not found'
    });
  }

  const { fullName, email, phone } = req.body;

  if (
    !fullName ||
    fullName.trim().length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')
  ) {
    return res.status(400).json({
      message: 'Invalid customer information'
    });
  }

  customer.fullName = fullName;
  customer.email = email;
  customer.phone = phone;

  res.status(200).json(customer);
});

// DELETE customer
router.delete('/:id', (req, res) => {
  const index = customers.findIndex(
    (c) => c.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: 'Customer not found'
    });
  }

  customers.splice(index, 1);

  res.status(200).json({
    message: 'Customer deleted successfully'
  });
});

export default router;
