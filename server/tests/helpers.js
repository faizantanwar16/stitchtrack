const mongoose = require('mongoose');
const User = require('../src/models/User');
const Order = require('../src/models/Order');

const connect = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  // Safety guard: never wipe a real database
  if (!mongoose.connection.name.endsWith('_test')) {
    await mongoose.disconnect();
    throw new Error('Refusing to run tests on a non-test database');
  }
};

const clearDb = async () => {
  await Order.deleteMany({});
  await User.deleteMany({});
};

const disconnect = async () => {
  await mongoose.disconnect();
};

module.exports = { connect, clearDb, disconnect };