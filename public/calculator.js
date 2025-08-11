// src/calculator.js
/**
 * @fileoverview Defines a simple calculator object with basic arithmetic operations.
 * This module is designed to be a "unit" and is tested in isolation.
 */

const calculator = {
    /**
     * Adds two numbers.
     * @param {number} a - The first number.
     * @param {number} b - The second number.
     * @returns {number} The sum of a and b.
     */
    add: (a, b) => a + b,

    /**
     * Subtracts the second number from the first.
     * @param {number} a - The first number.
     * @param {number} b - The second number.
     * @returns {number} The difference between a and b.
     */
    subtract: (a, b) => a - b,

    /**
     * Multiplies two numbers.
     * @param {number} a - The first number.
     * @param {number} b - The second number.
     * @returns {number} The product of a and b.
     */
    multiply: (a, b) => a * b,

    /**
     * Divides the first number by the second.
     * Throws an error if division by zero is attempted.
     * @param {number} a - The dividend.
     * @param {number} b - The divisor.
     * @returns {number} The quotient of a divided by b.
     * @throws {Error} If b is 0.
     */
    divide: (a, b) => {
        if (b === 0) {
            throw new Error("Cannot divide by zero.");
        }
        return a / b;
    },
};

// Export the calculator object for use in other modules
export default calculator;
