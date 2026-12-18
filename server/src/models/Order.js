// Order model (CommonJS)
// Links a user (owner) to an order record.
// Fields:
//   owner: ObjectId ref User, required.
//   customerName: required, trimmed.
//   phone: string, exactly 10 digits.
//   item: required, trimmed.
//   workType: enum Alteration | Stitching, required.
//   dueDate: Date, required.
//   status: enum Received | In Progress | Ready | Delivered, defaults to Received.
//   totalAmount: number >= 0, required.
//   advancePaid: number >= 0, default 0, may not exceed totalAmount.
//   notes: optional string.
//   virtual balance = totalAmount - advancePaid, exposed via getter.
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  customerName: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    match: /^\d{10}$/,
    trim: true
  },
  item: {
    type: String,
    required: true,
    trim: true
  },
  workType: {
    type: String,
    enum: ['Alteration', 'Stitching'],
    required: true
  },
  dueDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['Received', 'In Progress', 'Ready', 'Delivered'],
    default: 'Received'
  },
  totalAmount: {
    type: Number,
    min: 0,
    required: true
  },
  advancePaid: {
    type: Number,
    min: 0,
    default: 0
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Enforce advancePaid <= totalAmount on EVERY save (schema level, not duplicated in controllers).
// Rule: the advance can never be more than the total, checked on every save.
// invalidate() makes a normal validation error, so the API returns 400.
orderSchema.pre('validate', function () {
  if (this.advancePaid > this.totalAmount) {
    this.invalidate('advancePaid', 'advancePaid cannot exceed totalAmount');
  }
});

// balance: totalAmount - advancePaid (read-only virtual).
orderSchema.virtual('balance').get(function () {
  return this.totalAmount - this.advancePaid;
});

module.exports = mongoose.model('Order', orderSchema);
