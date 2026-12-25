# Week 4 quiz: JavaScript fundamentals I

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=4).

**This quiz checks that you can:**

- Link a JavaScript file and use the browser console to run and debug code.
- Declare variables with let and const and use the main data types.
- Use operators, template literals and type conversion.
- Control program flow with if/else, switch and logical operators.
- Break a word problem into steps (pseudocode) before writing code.

---

## 1. What happens when this code runs?

*Predict the output · Easy*

```js
const total = 10;
total = 20;
console.log(total);
```

- **A.** It logs `20`
- **B.** It logs `10`
- **C.** It throws `TypeError: Assignment to constant variable.`
- **D.** It logs `undefined`

<details>
<summary>Show answer</summary>

**C.** It throws `TypeError: Assignment to constant variable.`

A `const` variable can't be reassigned. Use `let` for values that change, like a running total, and `const` for everything else.

*Objective: Declare variables with let and const and use the main data types.*

</details>

---

## 2. What do these two lines log?

*Predict the output · Medium*

```js
console.log("5" + 3);
console.log("5" - 3);
```

- **A.** `53` then `2`
- **B.** `8` then `2`
- **C.** `53` then `NaN`
- **D.** `8` then `"2"`

<details>
<summary>Show answer</summary>

**A.** `53` then `2`

With a string, `+` joins text, so `"5" + 3` is `"53"`. `-` only works on numbers, so JavaScript converts `"5"` to 5 and gives `2`. This is why values from inputs should be converted with `Number()` before maths.

*Objective: Use operators, template literals and type conversion.*

</details>

---

## 3. What does this log?

*Predict the output · Easy*

```js
const name = "Amina";
const minutes = 120;
console.log(`${name} talked for ${minutes / 60} hours`);
```

- **A.** `${name} talked for ${minutes / 60} hours`
- **B.** `Amina talked for 120 / 60 hours`
- **C.** `name talked for 2 hours`
- **D.** `Amina talked for 2 hours`

<details>
<summary>Show answer</summary>

**D.** `Amina talked for 2 hours`

Inside backticks, `${...}` runs the expression and inserts the result. `minutes / 60` is calculated first, giving 2.

*Objective: Use operators, template literals and type conversion.*

</details>

---

## 4. What does this log?

*Predict the output · Medium*

```js
console.log(0 == "0", 0 === "0");
```

- **A.** `true true`
- **B.** `true false`
- **C.** `false true`
- **D.** `false false`

<details>
<summary>Show answer</summary>

**B.** `true false`

`==` converts types before comparing, so the string `"0"` becomes the number 0. `===` also compares types, and a number is not a string. Use `===` by default to avoid surprises.

*Objective: Use operators, template literals and type conversion.*

</details>

---

## 5. A form field gives you the string `"12GB"`. Which expression returns the number `12`?

*Concept · Medium*

- **A.** `parseInt("12GB")`
- **B.** `Number("12GB")`
- **C.** `"12GB" * 1`
- **D.** `String("12GB")`

<details>
<summary>Show answer</summary>

**A.** `parseInt("12GB")`

`parseInt` reads digits from the start and stops at the first non-digit, giving 12. `Number("12GB")` and `"12GB" * 1` both give `NaN` because the whole string isn't a valid number.

*Objective: Use operators, template literals and type conversion.*

</details>

---

## 6. What does this log?

*Predict the output · Easy*

```js
const minutes = 300;
let plan;

if (minutes > 500) {
  plan = "Gold";
} else if (minutes > 200) {
  plan = "Silver";
} else {
  plan = "Basic";
}
console.log(plan);
```

- **A.** `Gold`
- **B.** `Basic`
- **C.** `Silver`
- **D.** `Silver` and `Basic`

<details>
<summary>Show answer</summary>

**C.** `Silver`

Conditions are checked top to bottom and only the first true branch runs. 300 is not above 500, but it is above 200, so `plan` is `"Silver"` and the `else` is skipped.

*Objective: Control program flow with if/else, switch and logical operators.*

</details>

---

## 7. On Saturdays this logs both rates. Why?

*Spot the bug · Medium*

```js
const day = "sat";

switch (day) {
  case "sat":
    console.log("Weekend rate");
  case "mon":
    console.log("Weekday rate");
}
```

- **A.** Strings can't be used in `switch`
- **B.** Each `case` needs a `break`, or execution falls through to the next one
- **C.** The `switch` needs a `default` case
- **D.** `day` should be declared with `let`

<details>
<summary>Show answer</summary>

**B.** Each `case` needs a `break`, or execution falls through to the next one

Once a `case` matches, `switch` keeps running every line below it until it hits `break` (or the end). Add `break;` after each case's code.

*Objective: Control program flow with if/else, switch and logical operators.*

</details>

---

## 8. The customer left the name field empty. What does this log?

*Predict the output · Medium*

```js
const input = "";
const name = input || "Guest";
console.log(`Hello, ${name}`);
```

- **A.** `Hello, `
- **B.** `Hello, undefined`
- **C.** `Hello, false`
- **D.** `Hello, Guest`

<details>
<summary>Show answer</summary>

**D.** `Hello, Guest`

An empty string is falsy, so `||` moves on and returns the value on its right. `||` is a common way to give a default value.

*Objective: Control program flow with if/else, switch and logical operators.*

</details>

---

## 9. The balance is 50, but the console shows "Balance: 0" and "Empty" is never logged. What's the bug?

*Spot the bug · Hard*

```js
let balance = 50;

if (balance = 0) {
  console.log("Empty");
}
console.log("Balance: " + balance);
```

- **A.** `let` should be `const`
- **B.** You can't compare numbers to 0
- **C.** The `if` needs an `else`
- **D.** `=` assigns 0 to `balance`; the comparison should be `===`

<details>
<summary>Show answer</summary>

**D.** `=` assigns 0 to `balance`; the comparison should be `===`

A single `=` assigns. `balance = 0` sets balance to 0, and the condition becomes 0, which is falsy, so the block never runs. Use `===` to compare. Logging the variable, as here, is how you spot it in the console.

*Objective: Link a JavaScript file and use the browser console to run and debug code.*

</details>

---

## 10. The first 100 minutes each month are free; every minute after that costs $0.05. Which pseudocode calculates the cost correctly, including for customers who use fewer than 100 minutes?

*Scenario · Medium*

- **A.** extra = the larger of (minutes − 100) and 0; cost = extra × 0.05
- **B.** extra = minutes − 100; cost = extra × 0.05
- **C.** cost = minutes × 0.05 − 100
- **D.** if minutes > 100 then cost = minutes × 0.05

<details>
<summary>Show answer</summary>

**A.** extra = the larger of (minutes − 100) and 0; cost = extra × 0.05

Only minutes above 100 are charged, and the charge can never go negative. Subtracting 100 without a floor gives a negative cost for someone who used 60 minutes, and multiplying all minutes charges for the free ones too. Writing pseudocode first helps you test cases like these before coding.

*Objective: Break a word problem into steps (pseudocode) before writing code.*

</details>
