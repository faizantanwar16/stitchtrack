const Order = require('../models/Order');

// Valid status progression order
const STATUS_ORDER = ['Received', 'In Progress', 'Ready', 'Delivered'];

// Escape special regex characters for safe searching
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/orders
// List the logged-in user's orders, soonest dueDate first.
// Optional query: status (must be a valid status) and search (case-insensitive on customerName or phone).
const listOrders = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = { owner: req.userId };

    if (status) {
      if (!STATUS_ORDER.includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }
      filter.status = status;
    }

    if (search) {
      const safe = escapeRegex(String(search));
      const regex = new RegExp(safe, 'i');
      filter.$or = [
        { customerName: regex },
        { phone: regex }
      ];
    }

    const orders = await Order.find(filter).sort({ dueDate: 1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

// POST /api/orders
// Create an order. Owner is taken from req.userId, never from the body.
// Body: customerName, phone, item, workType, dueDate, totalAmount, advancePaid, notes.
// Returns 201 on success.
const createOrder = async (req, res, next) => {
  try {
    const { customerName, phone, item, workType, dueDate, totalAmount, advancePaid, notes } = req.body;

    const order = await Order.create({
      owner: req.userId,
      customerName,
      phone,
      item,
      workType,
      dueDate,
      totalAmount,
      advancePaid,
      notes
    });

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

// GET /api/orders/:id
// Return a single order only if it belongs to the logged-in user, else 404.
const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, owner: req.userId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
};

// PUT /api/orders/:id
// Edit detail fields only (customerName, phone, item, workType, dueDate, totalAmount, advancePaid, notes).
// Never allow changing status or owner. Load the order, assign fields, then save() so validators run.
// 404 if not the user's order.
const updateOrder = async (req, res, next) => {
  try {
    const allowed = ['customerName', 'phone', 'item', 'workType', 'dueDate', 'totalAmount', 'advancePaid', 'notes'];

    const order = await Order.findOne({ _id: req.params.id, owner: req.userId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        order[key] = req.body[key];
      }
    }

    await order.save();
    res.json(order);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/orders/:id/status
// Update status to exactly the next step in Received -> In Progress -> Ready -> Delivered.
// Returns 400 with a clear message if the transition is invalid or the order is already at its final state.
const updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    const order = await Order.findOne({ _id: req.params.id, owner: req.userId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // An order already in 'Delivered' cannot be re-statused; reject explicitly.
    if (order.status === 'Delivered') {
      return res.status(400).json({ message: 'Order is already Delivered' });
    }

    const currentIdx = STATUS_ORDER.indexOf(order.status);
    const nextIdx = STATUS_ORDER.indexOf(status);

    // Must be a valid status and exactly one step forward
    if (nextIdx === -1 || nextIdx !== currentIdx + 1) {
      return res.status(400).json({
        message: `Status must move from ${order.status} to ${STATUS_ORDER[currentIdx + 1]}`
      });
    }

    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/orders/:id
// Delete the user's own order and return { message }.
const deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findOneAndDelete({ _id: req.params.id, owner: req.userId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json({ message: 'Order deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listOrders,
  createOrder,
  getOrder,
  updateOrder,
  updateStatus,
  deleteOrder
};