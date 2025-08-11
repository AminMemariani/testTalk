// babel.config.js
/**
 * @fileoverview Babel configuration for transforming JavaScript code.
 * Used by Jest (via babel-jest) to process ES Modules and modern syntax.
 */

const config = {
  // Presets are sets of plugins that handle specific language features.
  // @babel/preset-env intelligently compiles JavaScript ES2015+ features
  // to ES5 based on the environments you're targeting.
  presets: [
    ['@babel/preset-env', {
      // Targets the current Node.js version Jest is running on.
      targets: {
        node: 'current',
      },
      // Important: Ensure modules are transformed. Setting to 'auto' or 'cjs'
      // tells Babel to transform import/export into CommonJS require/module.exports,
      // which Jest (running in Node.js) understands.
      modules: 'auto', // 'auto' allows Babel to decide, 'cjs' forces CommonJS
    }],
  ],
};

export default config;
