const express = require('express');
const {
  listOrders,
  createOrder,
  getOrder,
  updateOrder,
  updateStatus,
  deleteOrder
} = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/orders - list user's orders
router.get('/', protect, listOrders);

// POST /api/orders - create an order
router.post('/', protect, createOrder);

// GET /api/orders/:id - one order belonging to user
router.get('/:id', protect, getOrder);

// PUT /api/orders/:id - edit detail fields
router.put('/:id', protect, updateOrder);

// PATCH /api/orders/:id/status - update status
router.patch('/:id/status', protect, updateStatus);

// DELETE /api/orders/:id - delete user's own order
router.delete('/:id', protect, deleteOrder);

module.exports = router;