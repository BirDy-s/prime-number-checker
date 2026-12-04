"use strict";

// Checks whether a whole number (n) is prime
function evaluatePrime(n) {
  // Numbers (< 2) are never prime
  if (n < 2) {
    return {
      isPrime: false,
      reason: `${n} is not a prime number because prime numbers must be greater than 1.`,
      smallestFactor: null,
    };
  }

  // Handle 4 single prime numbers directly
  if (n === 2 || n === 3 || n === 5 || n === 7) {
    return {
      isPrime: true,
      reason: `${n} is a prime number (divisible only by 1 and itself).`,
      smallestFactor: null,
    };
  }

  // Filter any number divisible by 2, 3, 5, or 7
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

  // Check potential divisors up to square root of n
  const limit = Math.floor(Math.sqrt(n));

  // Skip multiples of 2 and 3 by stepping 6 at a time (6k ± 1 Rules)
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

  // The number is Prime result information
  return {
    isPrime: true,
    reason: `${n} is a prime number, no divisors exist between 2 and √${n} (${limit}).`,
    smallestFactor: null,
  };
}

// Cleans and validates user input before doing any math
function parseAndValidateInput(rawValue) {
  const trimmed = rawValue.trim();

  // Reject empty input
  if (trimmed === "") {
    return { valid: false, error: "Please enter a number." };
  }

  // Input only allow whole numbers
  if (!/^[+-]?\d+$/.test(trimmed)) {
    return {
      valid: false,
      error: "Invalid input. Please enter a whole integer (no decimals or letters).",
    };
  }

  const parsed = Number(trimmed);

  // Reject numbers too large(Max should be 9007199254740991 = 6361 × 1415987935033)
  if (!Number.isSafeInteger(parsed)) {
    return {
      valid: false,
      error: `Number exceeds safe integer precision (max: ${Number.MAX_SAFE_INTEGER}).`,
    };
  }

  return { valid: true, value: parsed };
}

// Connects the logic to the webpage UI
(function initApp() {
  if (typeof document === "undefined") return;

  // Grab references to HTML elements
  const form = document.getElementById("prime-form");
  const input = document.getElementById("number-input");
  const resultPanel = document.getElementById("result-panel");
  const resultBadge = document.getElementById("result-badge");
  const resultExplanation = document.getElementById("result-explanation");
  const historyList = document.getElementById("history-list");
  const clearHistoryBtn = document.getElementById("clear-history-btn");

  const MAX_HISTORY = 5;
  const history = [];

  // Show History on screen
  function renderHistory() {
    historyList.innerHTML = "";
    clearHistoryBtn.classList.toggle("hidden", history.length === 0);

    history.forEach((entry) => {
      const li = document.createElement("li");
      li.className = "history-item";

      const numSpan = document.createElement("span");
      numSpan.textContent = entry.number.toLocaleString();

      const statusSpan = document.createElement("span");
      statusSpan.className = `history-tag ${entry.isPrime ? "prime" : "composite"}`;
      statusSpan.textContent = entry.isPrime ? "Prime Number" : "Not Prime Number";

      li.append(numSpan, statusSpan);
      historyList.appendChild(li);
    });
  }

  // Saves 5 most recent results
  function addToHistory(number, isPrime) {
    history.unshift({ number, isPrime });
    if (history.length > MAX_HISTORY) {
      history.pop();
    }
    renderHistory();
  }

  // Runs when the user clicks "Check" or presses Enter
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const validation = parseAndValidateInput(input.value);

    // Show an error message if the input is invalid
    if (!validation.valid) {
      resultPanel.className = "result-panel state-error";
      resultBadge.textContent = "Invalid Input";
      resultExplanation.textContent = validation.error;
      return;
    }

    // Evaluate the number and display the result
    const num = validation.value;
    const outcome = evaluatePrime(num);

    resultPanel.className = outcome.isPrime
      ? "result-panel state-prime"
      : "result-panel state-composite";
    resultBadge.textContent = outcome.isPrime
      ? `${num.toLocaleString()} is a Prime Number!`
      : `${num.toLocaleString()} is NOT a Prime Number!`;
    resultExplanation.textContent = outcome.reason;

    addToHistory(num, outcome.isPrime);
  });

  // Clears the History list when "Clear" is clicked
  clearHistoryBtn.addEventListener("click", () => {
    history.length = 0;
    renderHistory();
  });
})();

// Exports functions for app.testing.js can run automated tests in Node.js
if (typeof module !== "undefined" && module.exports) {
  module.exports = { evaluatePrime, parseAndValidateInput };
}