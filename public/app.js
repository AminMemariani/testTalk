// public/app.js
/**
 * @fileoverview Handles the user interface interactions for the calculator.
 * It imports the core calculator logic and connects it to the HTML elements.
 * This module represents the "integration" layer of the application.
 *
 * This version includes console.log statements for debugging Cypress test failures.
 */

// Import calculator.js, now relative to app.js within the public/ directory
import calculator from './calculator.js';

/**
 * Displays a custom message box as a modal instead of using alert().
 * @param {string} message - The message to display.
 * @param {string} [type="Info"] - The type of message (e.g., "Info", "Warning", "Error").
 */
function displayMessageBox(message, type = "Info") {
    console.log(`displayMessageBox called: Type=${type}, Message=${message}`);
    const messageBox = document.createElement('div');
    messageBox.className = `fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50`;
    messageBox.innerHTML = `
        <div class="bg-white p-8 rounded-lg shadow-xl max-w-sm w-full text-center space-y-4">
            <h3 class="text-xl font-bold ${type === 'Error' ? 'text-red-600' : type === 'Warning' ? 'text-yellow-600' : 'text-blue-600'}">${type}</h3>
            <p class="text-gray-700">${message}</p>
            <button id="message-box-ok" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg w-full">OK</button>
        </div>
    `;
    document.body.appendChild(messageBox);

    // Add event listener to close the message box
    document.getElementById('message-box-ok').addEventListener('click', () => {
        console.log('Message box OK button clicked, removing message box.');
        messageBox.remove();
    });
}

// Ensure the DOM is fully loaded before interacting with elements
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded!');

    // Get references to HTML elements
    const number1Input = document.getElementById('number1');
    const number2Input = document.getElementById('number2');
    const calculateButton = document.getElementById('calculate-button');

    const sumResult = document.getElementById('sum-result');
    const diffResult = document.getElementById('diff-result');
    const prodResult = document.getElementById('prod-result');
    const quotResult = document.getElementById('quot-result');

    console.log('Initial sumResult textContent:', sumResult.textContent);

    // Add event listener to the calculate button
    calculateButton.addEventListener('click', () => {
        console.log('Calculate button clicked!');
        console.log('number1Input.value (before parse):', number1Input.value);
        console.log('number2Input.value (before parse):', number2Input.value);

        // Parse input values as floating-point numbers
        const num1 = parseFloat(number1Input.value);
        const num2 = parseFloat(number2Input.value);

        console.log('num1 (after parse):', num1, 'Type:', typeof num1);
        console.log('num2 (after parse):', num2, 'Type:', typeof num2);

        // Validate inputs
        if (isNaN(num1) || isNaN(num2)) {
            console.error("Invalid numbers detected! Calling displayMessageBox.");
            displayMessageBox("Please enter valid numbers.", "Error");
            return; // Stop execution if inputs are invalid
        }

        // Perform calculations using the calculator unit and update UI
        const sum = calculator.add(num1, num2);
        console.log('calculator.add result:', sum);
        sumResult.textContent = sum;
        console.log('sumResult.textContent set to:', sumResult.textContent);

        diffResult.textContent = calculator.subtract(num1, num2);
        prodResult.textContent = calculator.multiply(num1, num2);
        
        // Handle division by zero specifically
        try {
            const quotient = calculator.divide(num1, num2);
            console.log('calculator.divide result:', quotient);
            quotResult.textContent = quotient;
        } catch (e) {
            console.error('Division by zero error caught:', e.message);
            quotResult.textContent = e.message; // Display the error message
            displayMessageBox(e.message, "Warning"); // Show warning to user
        }
        console.log('All results updated.');
    });
});
