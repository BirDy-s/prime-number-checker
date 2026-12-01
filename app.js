"use strict";

function evaluatePrime(n) {
  if (n < 2) {
    return {
      isPrime: false,
      reason: `${n} is not prime because prime numbers must be greater than 1.`,
      smallestFactor: null,
    };
  }

  if (n === 2 || n === 3) {
    return {
      isPrime: true,
      reason: `${n} is a prime number (divisible only by 1 and itself).`,
      smallestFactor: null,
    };
  }

  if (n % 2 === 0) {
    return {
      isPrime: false,
      reason: `${n} is composite because it is divisible by 2 (${n} = 2 × ${n / 2}).`,
      smallestFactor: 2,
    };
  }

  if (n % 3 === 0) {
    return {
      isPrime: false,
      reason: `${n} is composite because it is divisible by 3 (${n} = 3 × ${n / 3}).`,
      smallestFactor: 3,
    };
  }

  return {
    isPrime: null,
    reason: `${n} is not divisible by 2 or 3 — checks for 5, 7, and general n will be added next.`,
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
      resultBadge.textContent = `${num} is Prime`;
    } else if (outcome.isPrime === false) {
      resultBadge.textContent = `${num} is Not Prime`;
    } else {
      resultBadge.textContent = "Pending Next Milestone";
    }

    resultExplanation.textContent = outcome.reason;
  });
})();