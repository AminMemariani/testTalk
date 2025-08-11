// test/integration/app.test.js
/**
 * @fileoverview Integration tests for the calculator web application.
 * These tests simulate user interaction with the UI and verify the end-to-end functionality.
 */

// Describe block for grouping related integration tests
describe('Calculator Web Application Integration Tests', () => {

  // Test case for successful calculation
  it('should correctly calculate and display all results for valid inputs', () => {
    // 1. Visit the HTML file directly. Since baseUrl is set to http://localhost:8000
    // and http-server is serving from the 'public' folder, index.html is at the root.
    cy.visit('/index.html');

    // 2. Locate the input fields, clear them, and then type values into them
    cy.get('#number1').clear().type('10'); // Clear and type '10'
    cy.get('#number2').clear().type('5');  // Clear and type '5'

    // 3. Locate the "Calculate" button and click it
    cy.get('#calculate-button').click();

    // 4. Assert that the result elements display the expected values
    cy.get('#sum-result').should('have.text', '15');     // 10 + 5 = 15
    cy.get('#diff-result').should('have.text', '5');     // 10 - 5 = 5
    cy.get('#prod-result').should('have.text', '50');    // 10 * 5 = 50
    cy.get('#quot-result').should('have.text', '2');     // 10 / 5 = 2
  });

  // Test case for division by zero error handling
  it('should display an error message for division by zero', () => {
    cy.visit('/index.html'); // Start with a fresh page

    cy.get('#number1').clear().type('10');
    cy.get('#number2').clear().type('0'); // Intentionally set the second number to zero

    cy.get('#calculate-button').click();

    // Assert that the quotient result shows the error message from calculator.js
    cy.get('#quot-result').should('have.text', 'Cannot divide by zero.');

    // Assert that the custom message box appears with the warning
    cy.get('.fixed.inset-0').should('be.visible'); // Check if the message box element is visible
    cy.get('.fixed.inset-0 h3').should('have.text', 'Warning'); // Check the title
    cy.get('.fixed.inset-0 p').should('have.text', 'Cannot divide by zero.'); // Check the message content
    
    // Click OK to dismiss the message box
    cy.get('#message-box-ok').click();
    cy.get('.fixed.inset-0').should('not.exist'); // Assert the message box is gone
  });

  // Test case for invalid input (non-numeric)
  it('should display an error message for invalid non-numeric input', () => {
    cy.visit('/index.html');

    cy.get('#number1').clear().type('abc'); // Invalid input
    cy.get('#number2').clear().type('123');

    cy.get('#calculate-button').click();

    // Assert that the custom message box appears with the error
    cy.get('.fixed.inset-0').should('be.visible');
    cy.get('.fixed.inset-0 h3').should('have.text', 'Error');
    cy.get('.fixed.inset-0 p').should('have.text', 'Please enter valid numbers.');
    
    cy.get('#message-box-ok').click();
    cy.get('.fixed.inset-0').should('not.exist');
  });

});
