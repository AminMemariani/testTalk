// jest.config.js
/**
 * @type {import('jest').Config}
 */
const config = {
  // Use babel-jest to transform JavaScript files.
  // This is crucial for handling ES Module syntax (import/export) and other modern JS features.
  transform: {
    '^.+\\.js$': 'babel-jest',
  },

  // Prevents Jest from transforming files in node_modules,
  // except for specific ones if they also use ES module syntax and need transformation.
  // If you later have a dependency in node_modules that is also an ES module and Jest
  // can't handle it, you might need to adjust this pattern.
  transformIgnorePatterns: [
    '/node_modules/(?!.*(your-es-module-lib-here)).+\\.js$', // Keep this as a general good practice.
  ],

  // Maps module imports to actual files. This helps Jest resolve your module paths correctly.
  moduleNameMapper: {
    // This regex ensures that when an import like '../../src/calculator.js' is encountered,
    // Jest correctly maps it to the actual file on the filesystem.
    '^(.+\\.js)$': '$1',
  },

  // The test environment that will be used for testing.
  // 'node' is suitable for unit tests of pure JavaScript logic.
  testEnvironment: 'node',

  // Specifies where Jest should look for test files.
  testMatch: [
    '**/test/unit/**/*.test.js', // Finds files like calculator.test.js in test/unit/
  ],
};

export default config;
