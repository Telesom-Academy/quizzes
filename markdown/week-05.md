# Week 5 quiz: JavaScript fundamentals II

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=5).

**This quiz checks that you can:**

- Write function declarations, expressions and arrow functions with parameters and return values.
- Explain variable scope and hoisting.
- Create and change arrays, and use loops (for, while, for...of) to process them.
- Model real data with objects and arrays of objects.
- Use array methods: map, filter, find, reduce and sort.

---

## 1. This logs `undefined` instead of `8`. Why?

*Spot the bug · Medium*

```js
const double = (n) => {
  n * 2;
};
console.log(double(4));
```

- **A.** Arrow functions can't take parameters in brackets
- **B.** `const` functions can't be called
- **C.** With curly braces, an arrow function needs `return`
- **D.** `n * 2` should be `n ** 2`

<details>
<summary>Show answer</summary>

**C.** With curly braces, an arrow function needs `return`

With `{ }` the body is a normal block, so you must write `return n * 2;`. Without braces, `(n) => n * 2` returns the value automatically.

*Objective: Write function declarations, expressions and arrow functions with parameters and return values.*

</details>

---

## 2. What does this log?

*Predict the output · Medium*

```js
let count = 1;

function add() {
  let count = 5;
  count++;
}

add();
console.log(count);
```

- **A.** `1`
- **B.** `2`
- **C.** `5`
- **D.** `6`

<details>
<summary>Show answer</summary>

**A.** `1`

The `let count` inside the function is a new variable that only exists inside `add`. It shadows the outer one, so `count++` changes the inner copy and the outer `count` stays 1.

*Objective: Explain variable scope and hoisting.*

</details>

---

## 3. What happens when this runs?

*Predict the output · Hard*

```js
sayHi();

const sayHi = () => {
  console.log("Hi!");
};
```

- **A.** It logs `Hi!`
- **B.** Nothing happens
- **C.** It logs `undefined`
- **D.** It throws a `ReferenceError` because `sayHi` is used before it is initialised

<details>
<summary>Show answer</summary>

**D.** It throws a `ReferenceError` because `sayHi` is used before it is initialised

Function declarations (`function sayHi() {}`) are hoisted, so they can be called before the line they're written on. A `const` holding an arrow function is not available until its line runs. Calling it earlier throws.

*Objective: Explain variable scope and hoisting.*

</details>

---

## 4. What does this log?

*Predict the output · Easy*

```js
const items = ["rice", "tea"];
items.push("milk");
console.log(items.length);
```

- **A.** `2`
- **B.** `3`
- **C.** It throws, because `items` is a `const`
- **D.** `undefined`

<details>
<summary>Show answer</summary>

**B.** `3`

`const` stops you from reassigning the variable to a new array, but the array itself can still be changed. `push` adds an item, so the length is 3.

*Objective: Create and change arrays, and use loops (for, while, for...of) to process them.*

</details>

---

## 5. What does this log?

*Predict the output · Easy*

```js
const prices = [10, 20, 30];
let total = 0;

for (const price of prices) {
  if (price > 15) {
    total += price;
  }
}
console.log(total);
```

- **A.** `60`
- **B.** `50`
- **C.** `30`
- **D.** `20`

<details>
<summary>Show answer</summary>

**B.** `50`

`for...of` visits each value. Only 20 and 30 are above 15, so the total is 50.

*Objective: Create and change arrays, and use loops (for, while, for...of) to process them.*

</details>

---

## 6. You have an array of prices in dollars and need a new array of the same prices in shillings. Which method fits?

*Concept · Easy*

- **A.** `filter`
- **B.** `find`
- **C.** `map`
- **D.** `reduce`

<details>
<summary>Show answer</summary>

**C.** `map`

`map` returns a new array of the same length, with each item transformed by your function. `filter` keeps some items, `find` returns one item, and `reduce` combines everything into one value.

*Objective: Use array methods: map, filter, find, reduce and sort.*

</details>

---

## 7. What does this log?

*Predict the output · Medium*

```js
const products = [
  { name: "Tea", stock: 0 },
  { name: "Rice", stock: 12 },
  { name: "Milk", stock: 0 },
];

const out = products.filter((p) => p.stock === 0);
console.log(out.length, products.length);
```

- **A.** `2 3`
- **B.** `2 1`
- **C.** `1 3`
- **D.** `3 3`

<details>
<summary>Show answer</summary>

**A.** `2 3`

`filter` returns a new array with the matching items (Tea and Milk) and leaves the original array unchanged, so it still has 3 items.

*Objective: Use array methods: map, filter, find, reduce and sort.*

</details>

---

## 8. What is `revenue`?

*Predict the output · Medium*

```js
const sales = [
  { price: 2, qty: 3 },
  { price: 5, qty: 1 },
];

const revenue = sales.reduce(
  (sum, sale) => sum + sale.price * sale.qty,
  0
);
```

- **A.** `7`
- **B.** `10`
- **C.** `[6, 5]`
- **D.** `11`

<details>
<summary>Show answer</summary>

**D.** `11`

`reduce` starts `sum` at 0, then adds each sale's price × quantity: 0 + 6 + 5 = 11.

*Objective: Use array methods: map, filter, find, reduce and sort.*

</details>

---

## 9. This logs `[10, 100, 9]`. Why isn't it sorted from smallest to largest?

*Spot the bug · Hard*

```js
const qty = [10, 9, 100];
qty.sort();
console.log(qty);
```

- **A.** `sort` only works on strings, so the numbers must be converted first
- **B.** The array must be declared with `let` to be sorted
- **C.** `sort` returns a new array and the original is unchanged
- **D.** Without a compare function, `sort` compares values as text; use `qty.sort((a, b) => a - b)`

<details>
<summary>Show answer</summary>

**D.** Without a compare function, `sort` compares values as text; use `qty.sort((a, b) => a - b)`

By default `sort` turns items into strings and sorts them alphabetically, so "100" comes before "9". Pass `(a, b) => a - b` for ascending numbers, or `b - a` for descending.

*Objective: Use array methods: map, filter, find, reduce and sort.*

</details>

---

## 10. The shop wants total revenue for each category (Drinks, Food, Household). What's the most useful shape for the result?

*Scenario · Medium*

- **A.** `{ Drinks: 120, Food: 340, Household: 95 }`
- **B.** `[120, 340, 95]`
- **C.** `"Drinks 120, Food 340, Household 95"`
- **D.** Three separate variables: `drinks`, `food`, `household`

<details>
<summary>Show answer</summary>

**A.** `{ Drinks: 120, Food: 340, Household: 95 }`

An object keyed by category name keeps each total next to its label, works for any number of categories, and lets you read one directly, like `totals.Food`. A bare array loses the labels, and a string can't be used for further maths.

*Objective: Model real data with objects and arrays of objects.*

</details>
