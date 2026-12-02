"use strict";

const assert = require("node:assert/strict");
const { evaluatePrime, parseAndValidateInput } = require("./app.js");

// Cases: (< 2)
assert.equal(evaluatePrime(-7).isPrime, false);
assert.equal(evaluatePrime(0).isPrime, false);
assert.equal(evaluatePrime(1).isPrime, false);

// Base Case (2, 3, 5, 7)
[2, 3, 5, 7].forEach((prime) => {
  const res = evaluatePrime(prime);
  assert.equal(res.isPrime, true, `Expected ${prime} to be prime`);
  assert.equal(res.smallestFactor, null);
});

// Composite numbers & smallest factor verification
assert.deepEqual(
  { isPrime: evaluatePrime(4).isPrime, factor: evaluatePrime(4).smallestFactor },
  { isPrime: false, factor: 2 }
);
assert.deepEqual(
  { isPrime: evaluatePrime(49).isPrime, factor: evaluatePrime(49).smallestFactor },
  { isPrime: false, factor: 7 }
);
assert.deepEqual(
  { isPrime: evaluatePrime(143).isPrime, factor: evaluatePrime(143).smallestFactor },
  { isPrime: false, factor: 11 }
);

// Larger primes (6k ± 1 range & MAX_SAFE_INTEGER (Should be 9007199254740991 = 6361 × 1415987935033)
assert.equal(evaluatePrime(139).isPrime, true);
assert.equal(evaluatePrime(104729).isPrime, true);
assert.equal(evaluatePrime(Number.MAX_SAFE_INTEGER).isPrime, false);

// Validation guardrails
assert.equal(parseAndValidateInput("").valid, false);
assert.equal(parseAndValidateInput("   ").valid, false);
assert.equal(parseAndValidateInput("3.14").valid, false);
assert.equal(parseAndValidateInput("abc").valid, false);
assert.equal(parseAndValidateInput("9007199254740992").valid, false);
assert.deepEqual(parseAndValidateInput("  97 "), { valid: true, value: 97 });

console.log("All unit tests passed successfully!");