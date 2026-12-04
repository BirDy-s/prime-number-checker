# Prime Number Checker

A web application to verify whether an integer is prime using optimized rules division.

**Live Demo:** [https://prime-number-checker-rho.vercel.app/](https://prime-number-checker-rho.vercel.app/)

## Problem-Solving Approach & Architecture
- **Algorithm ($6k \pm 1$ Rules Division):** Checks small numbers (`2`, `3`, `5`, `7`) right away, and checks remaining candidates of the form $6k \pm 1$ up to $\lfloor\sqrt{n}\rfloor$. This avoids unnecessary checks and keeps the app fast even for large numbers.
- **Clean Code Structure:** Separates the math and validation logic (`evaluatePrime`, `parseAndValidateInput`) from the webpage UI code so the logic is easy to read, maintain, and test.
- **Safe Input Handling:** Blocks empty fields, letters, decimals, and numbers larger than JavaScript's safe integer limit to prevent inaccurate results.

## Project Structure
- `index.html` Semantic markup and accessibility attributes (`aria-live`)
- `styles.css` Responsive layout and component styling
- `app.js` Documented prime evaluation logic, input validation, and UI state controller
- `app.testing.js` Zero-dependency unit test suite using Node's built-in `assert` module

## Running Locally & Testing
- **App:** Open `index.html` in any modern web browser.
- **Unit Tests:** Run `node app.testing.js` (requires Node.js).

## Roadmap Completed
- [x] **Milestone 1:** Frontend HTML structure and responsive CSS layout
- [x] **Milestone 2:** Base prime evaluation for `2` and `3`
- [x] **Milestone 3:** Extend base prime checks to `5` and `7`
- [x] **Milestone 4:** General prime evaluation for any integer $n$ ($6k \pm 1$)
- [x] **Milestone 5:** Input validation guardrails and recent check history
- [x] **Milestone 6:** Unit tests and final documentation
- [x] **Milestone 7:** Deploy live web application to Vercel