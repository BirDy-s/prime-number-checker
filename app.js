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


function parseAndValidateInput(rawValue) {
  const trimmed = rawValue.trim();

  if (trimmed === "") {
    return { valid: false, error: "Please enter a number." };
  }

  if (!/^[+-]?\d+$/.test(trimmed)) {
    return {
      valid: false,
      error: "Invalid input. Please enter a whole integer (no decimals or letters).",
    };
  }

  const parsed = Number(trimmed);

  if (!Number.isSafeInteger(parsed)) {
    return {
      valid: false,
      error: `Number exceeds safe integer precision (max: ${Number.MAX_SAFE_INTEGER}).`,
    };
  }

  return { valid: true, value: parsed };
}

(function initApp() {
  const form = document.getElementById("prime-form");
  const input = document.getElementById("number-input");
  const resultBadge = document.getElementById("result-badge");
  const resultExplanation = document.getElementById("result-explanation");
  const historyList = document.getElementById("history-list");
  const clearHistoryBtn = document.getElementById("clear-history-btn");

  const MAX_HISTORY = 5;
  const history = [];

  function renderHistory() {
    historyList.innerHTML = "";
    clearHistoryBtn.classList.toggle("hidden", history.length === 0);

    history.forEach((entry) => {
      const li = document.createElement("li");
      li.className = "history-item";

      const numSpan = document.createElement("span");
      numSpan.textContent = entry.number.toLocaleString();

      const statusSpan = document.createElement("span");
      statusSpan.className = "history-tag";
      statusSpan.textContent = entry.isPrime ? "Prime" : "Not Prime";

      li.append(numSpan, statusSpan);
      historyList.appendChild(li);
    });
  }

  function addToHistory(number, isPrime) {
    history.unshift({ number, isPrime });
    if (history.length > MAX_HISTORY) {
      history.pop();
    }
    renderHistory();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const validation = parseAndValidateInput(input.value);

    if (!validation.valid) {
      resultBadge.textContent = "Invalid Input";
      resultExplanation.textContent = validation.error;
      return;
    }

    const num = validation.value;
    const outcome = evaluatePrime(num);

    resultBadge.textContent = outcome.isPrime
      ? `${num.toLocaleString()} is Prime Number!`
      : `${num.toLocaleString()} is NOT Prime Number!`;
    resultExplanation.textContent = outcome.reason;

    addToHistory(num, outcome.isPrime);
  });

  clearHistoryBtn.addEventListener("click", () => {
    history.length = 0;
    renderHistory();
  });
})();