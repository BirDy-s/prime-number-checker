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

  const limit = Math.floor(Math.sqrt(n));

  for (let i = 11; i <= limit; i += 6) {
    if (n % i === 0) {
      return {
        isPrime: false,
        reason: `${n} is composite because it is divisible by ${i} (${n} = ${i} x ${n / i}).`,
        smallestFactor: i,
      };
    }

    const nextCandidate = i + 2;
    if (nextCandidate <= limit && n % nextCandidate === 0) {
      return {
        isPrime: false,
        reason: `${n} is composite because it is divisible by ${nextCandidate} (${n} = ${nextCandidate} x ${n / nextCandidate}).`,
        smallestFactor: nextCandidate,
      };
    }
  }

  return {
    isPrime: true,
    reason: `${n} is prime, no divisors exist between 2 and √${n} (${limit}).`,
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

    resultBadge.textContent = outcome.isPrime
      ? `${num.toLocaleString()} is Prime Number!`
      : `${num.toLocaleString()} is NOT Prime Number!`;
    resultExplanation.textContent = outcome.reason;
  });
})();