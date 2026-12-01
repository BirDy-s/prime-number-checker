"use strict";

function evaluatePrime(n) {
  if (n < 2) {
    return {
      isPrime: false,
      reason: `${n} is not prime because prime numbers must be greater than 1.`,
      smallestFactor: null,
    };
  }

  if (n === 2 || n === 3 || n === 5 || n === 7) {
    return {
      isPrime: true,
      reason: `${n} is a prime number (divisible only by 1 and itself).`,
      smallestFactor: null,
    };
  }

  if (n % 2 === 0) {
    return {
      isPrime: false,
      reason: `${n} is composite because it is divisible by 2 (${n} = 2 x ${n / 2}).`,
      smallestFactor: 2,
    };
  }

  if (n % 3 === 0) {
    return {
      isPrime: false,
      reason: `${n} is composite because it is divisible by 3 (${n} = 3 x ${n / 3}).`,
      smallestFactor: 3,
    };
  }

  if (n % 5 === 0) {
    return {
      isPrime: false,
      reason: `${n} is composite because it is divisible by 5 (${n} = 5 x ${n / 5}).`,
      smallestFactor: 5,
    };
  }

  if (n % 7 === 0) {
    return {
      isPrime: false,
      reason: `${n} is composite because it is divisible by 7 (${n} = 7 x ${n / 7}).`,
      smallestFactor: 7,
    };
  }

  return {
    isPrime: null,
    reason: `${n} is not divisible by 2, 3, 5, or 7 — general and check will be added in Milestone 4.`,
    smallestFactor: null,
  };
}


(function initApp() {
  const form = document.getElementById("prime-form");
  const input = document.getElementById("number-input");
  const resultBadge = document.getElementById("result-badge");
  const resultExplanation = document.getElementById("result-explanation");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const num = Number(input.value.trim());
    const outcome = evaluatePrime(num);

    if (outcome.isPrime === true) {
      resultBadge.textContent = `${num} is Prime Number!`;
    } else if (outcome.isPrime === false) {
      resultBadge.textContent = `${num} is NOT Prime Number!`;
    } else {
      resultBadge.textContent = "Pending Next Milestone";
    }

    resultExplanation.textContent = outcome.reason;
  });
})();