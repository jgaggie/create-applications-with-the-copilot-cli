/**
 * calculator.js - Node.js CLI Calculator
 *
 * Supported operations:
 *   add        - Addition (+): sum of two numbers
 *   subtract   - Subtraction (-): difference of two numbers
 *   multiply   - Multiplication (×): product of two numbers
 *   divide     - Division (÷): quotient of two numbers (division by zero is handled)
 *   modulo     - Modulo (%): remainder of a divided by b
 *   power      - Exponentiation (**): base raised to the exponent
 *   squareRoot - Square root (√): square root of n (error on negative input)
 *
 * Usage:
 *   node calculator.js add 4 2           → 6
 *   node calculator.js subtract 9 3      → 6
 *   node calculator.js multiply 3 4      → 12
 *   node calculator.js divide 10 2       → 5
 *   node calculator.js modulo 10 3       → 1
 *   node calculator.js power 2 8         → 256
 *   node calculator.js squareRoot 9      → 3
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

// Modulo: returns the remainder of a divided by b
function modulo(a, b) {
  return a % b;
}

// Power: returns base raised to the exponent
function power(base, exponent) {
  return base ** exponent;
}

// Square root: returns the square root of n
// Throws an error if n is negative
function squareRoot(n) {
  if (n < 0) throw new Error('Cannot take the square root of a negative number');
  return Math.sqrt(n);
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };

// CLI entry point
if (require.main === module) {
  const [, , operation, rawA, rawB] = process.argv;
  const twoArgOps = ['add', 'subtract', 'multiply', 'divide', 'modulo', 'power'];
  const oneArgOps = ['squareRoot'];
  const allOps = [...twoArgOps, ...oneArgOps];

  if (!operation || !rawA) {
    console.error('Usage: node calculator.js <operation> <num1> [num2]');
    console.error(`  Two-argument operations: ${twoArgOps.join(', ')}`);
    console.error(`  One-argument operations:  ${oneArgOps.join(', ')}`);
    process.exit(1);
  }

  if (!allOps.includes(operation)) {
    console.error(`Unknown operation: "${operation}". Supported: ${allOps.join(', ')}`);
    process.exit(1);
  }

  const a = parseFloat(rawA);

  if (isNaN(a)) {
    console.error('Arguments must be valid numbers.');
    process.exit(1);
  }

  try {
    let result;
    if (oneArgOps.includes(operation)) {
      result = { squareRoot }[operation](a);
    } else {
      if (!rawB) {
        console.error(`Operation "${operation}" requires two arguments.`);
        process.exit(1);
      }
      const b = parseFloat(rawB);
      if (isNaN(b)) {
        console.error('Both arguments must be valid numbers.');
        process.exit(1);
      }
      result = { add, subtract, multiply, divide, modulo, power }[operation](a, b);
    }
    console.log(result);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}
