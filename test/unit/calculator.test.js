// test/unit/calculator.test.js
/**
 * @fileoverview Unit tests for the calculator.js module.
 * These tests verify the core arithmetic logic in isolation.
 */

// Import the module we are testing
import calculator from '../../public/calculator.js'; // Adjust path based on your structure

// Describe block groups related tests
describe('calculator.js Unit Tests', () => {

  // Test cases for the 'add' function
  test('add: should correctly add two positive numbers', () => {
    expect(calculator.add(5, 3)).toBe(8);
  });
  
  test('add: should correctly add a positive and a negative number', () => {
    expect(calculator.add(10, -5)).toBe(5);
  });

  test('add: should correctly add two negative numbers', () => {
    expect(calculator.add(-2, -7)).toBe(-9);
  });

  test('add: should handle decimal numbers', () => {
    expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3); // Use toBeCloseTo for floating point comparisons
  });

  // Test cases for the 'subtract' function
  test('subtract: should correctly subtract two positive numbers', () => {
    expect(calculator.subtract(10, 4)).toBe(6);
  });

  test('subtract: should correctly subtract a larger number from a smaller number', () => {
    expect(calculator.subtract(5, 12)).toBe(-7);
  });

  // Test cases for the 'multiply' function
  test('multiply: should correctly multiply two positive numbers', () => {
    expect(calculator.multiply(6, 7)).toBe(42);
  });

  test('multiply: should correctly multiply by zero', () => {
    expect(calculator.multiply(100, 0)).toBe(0);
  });

  test('multiply: should handle negative numbers', () => {
    expect(calculator.multiply(-3, 5)).toBe(-15);
  });

  // Test cases for the 'divide' function
  test('divide: should correctly divide two numbers', () => {
    expect(calculator.divide(20, 5)).toBe(4);
  });

  test('divide: should handle division resulting in a decimal', () => {
    expect(calculator.divide(1, 2)).toBe(0.5);
  });

  test('divide: should throw an error when dividing by zero', () => {
    // Jest's toThrow matcher is used for functions that are expected to throw errors
    expect(() => calculator.divide(10, 0)).toThrow("Cannot divide by zero.");
  });
});
