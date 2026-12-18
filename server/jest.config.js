module.exports = {
  testEnvironment: 'node',
  setupFiles: ['<rootDir>/tests/setupEnv.js'],
  testTimeout: 20000,
  maxWorkers: 1, // tests share one database, so run them one at a time
};