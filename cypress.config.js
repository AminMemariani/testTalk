// cypress.config.js
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    // Defines the base URL for your tests. Cypress will prepend this to `cy.visit()` calls.
    // Since your `index.html` is in `public/`, we can set `baseUrl` to serve files from there
    // during tests. When running `cypress open`, Cypress starts its own web server for this.
    // If you were running a separate dev server (e.g., `http://localhost:3000`), you'd put that URL here.
    baseUrl: 'http://localhost:8000', // Example: adjust if you run a local server
    
    // Spec pattern to find your test files.
    // This tells Cypress where to look for your .cy.js, .spec.js, or .test.js files.
    specPattern: 'test/integration/**/*.js', 

    // IMPORTANT: Set supportFile to false if you don't need global setup code for your tests.
    // This resolves the "supportFile missing" error.
    supportFile: false,

    // Optional: Configure video recording of tests
    video: false, // Set to true if you want to record videos of your test runs

    // Optional: Configure screenshots on failure
    screenshotOnRunFailure: true,

    // SetupNodeEvents allows you to hook into various Cypress events.
    // This is useful for tasks like processing preprocessors, managing environment variables, etc.
    // For a simple HTML/JS app, it might not be immediately necessary but is good practice.
    setupNodeEvents(on, config) {
      // implement node event listeners here
      // For example, you might add a webpack preprocessor here for more complex JS setups
    },
  },
});
