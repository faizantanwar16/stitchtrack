require('dotenv').config();

if (!process.env.MONGO_URI_TEST) {
  throw new Error('MONGO_URI_TEST is missing in server/.env');
}
// The app reads MONGO_URI, so point it at the test database
process.env.MONGO_URI = process.env.MONGO_URI_TEST;
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_secret';