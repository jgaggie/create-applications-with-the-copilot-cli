/**
 * calculator.js - Node.js CLI Calculator
 *
 * Supported operations (matching the four basic math operations):
 *   add      - Addition (+): sum of two numbers
 *   subtract - Subtraction (-): difference of two numbers
 *   multiply - Multiplication (×): product of two numbers
 *   divide   - Division (÷): quotient of two numbers (division by zero is handled)
 *
 * Usage:
 *   node calculator.js add 4 2        → 6
 *   node calculator.js subtract 9 3   → 6
 *   node calculator.js multiply 3 4   → 12
 *   node calculator.js divide 10 2    → 5
 */

// Addition: returns the sum of a and b
function add(a, b) {
  return a + b;
}

// Subtraction: returns the difference of a and b
function subtract(a, b) {
  return a - b;
}

// Multiplication: returns the product of a and b
function multiply(a, b) {
  return a * b;
}

// Division: returns the quotient of a divided by b
// Throws an error if b is zero to prevent division by zero
function divide(a, b) {
  if (b === 0) throw new Error('Division by zero is not allowed');
  return a / b;
}

module.exports = { add, subtract, multiply, divide };

// CLI entry point
if (require.main === module) {
  const [, , operation, rawA, rawB] = process.argv;
  const operations = ['add', 'subtract', 'multiply', 'divide'];

  if (!operation || !rawA || !rawB) {
    console.error('Usage: node calculator.js <add|subtract|multiply|divide> <num1> <num2>');
    process.exit(1);
  }

  if (!operations.includes(operation)) {
    console.error(`Unknown operation: "${operation}". Supported: ${operations.join(', ')}`);
    process.exit(1);
  }

  const a = parseFloat(rawA);
  const b = parseFloat(rawB);

  if (isNaN(a) || isNaN(b)) {
    console.error('Both arguments must be valid numbers.');
    process.exit(1);
  }

  try {
    const result = { add, subtract, multiply, divide }[operation](a, b);
    console.log(result);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}
