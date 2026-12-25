# Week 7 quiz: Modern JavaScript, async JavaScript & APIs

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=7).

**This quiz checks that you can:**

- Use ES6+ features: destructuring, spread and rest, optional chaining, and ES modules.
- Explain synchronous vs asynchronous code and the event loop at a high level.
- Write asynchronous code with callbacks, promises and async/await, with try/catch.
- Explain how APIs work: HTTP methods, status codes, request and response, JSON.
- Fetch data from a public API and render it, with loading and error states.

---

## 1. What does this log?

*Predict the output · Easy*

```js
const user = { name: "Ayaan", city: "Hargeisa" };
const { name, phone = "none" } = user;
console.log(name, phone);
```

- **A.** `Ayaan Hargeisa`
- **B.** `Ayaan undefined`
- **C.** `Ayaan none`
- **D.** It throws, because `phone` doesn't exist on `user`

<details>
<summary>Show answer</summary>

**C.** `Ayaan none`

Destructuring pulls properties out by name. `user` has no `phone`, so the default after `=` is used instead of `undefined`.

*Objective: Use ES6+ features: destructuring, spread and rest, optional chaining, and ES modules.*

</details>

---

## 2. What does this log?

*Predict the output · Medium*

```js
const a = [1, 2];
const b = [...a, 3];
b.push(4);
console.log(a.length, b.length);
```

- **A.** `2 4`
- **B.** `4 4`
- **C.** `3 4`
- **D.** `2 3`

<details>
<summary>Show answer</summary>

**A.** `2 4`

Spread copies the items into a brand-new array, so `b` is separate from `a`. Pushing to `b` leaves `a` with its 2 items. React relies on this pattern for updating state.

*Objective: Use ES6+ features: destructuring, spread and rest, optional chaining, and ES modules.*

</details>

---

## 3. A show from the TV API has no rating yet. What does this log?

*Predict the output · Medium*

```js
const show = { name: "Ilays", rating: null };
console.log(show.rating?.average ?? "No rating");
```

- **A.** `null`
- **B.** `undefined`
- **C.** It throws `TypeError: Cannot read properties of null`
- **D.** `No rating`

<details>
<summary>Show answer</summary>

**D.** `No rating`

`?.` stops and returns `undefined` when the value before it is `null` or `undefined`, instead of throwing. `??` then supplies the fallback. Real API data often has missing fields like this.

*Objective: Use ES6+ features: destructuring, spread and rest, optional chaining, and ES modules.*

</details>

---

## 4. In what order are the letters logged?

*Predict the output · Hard*

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
```

- **A.** A B C D
- **B.** A D C B
- **C.** A D B C
- **D.** A C D B

<details>
<summary>Show answer</summary>

**B.** A D C B

Synchronous code runs first (A, D). Then the event loop runs promise callbacks (C) before timer callbacks (B), even when the timer is 0 ms.

*Objective: Explain synchronous vs asynchronous code and the event loop at a high level.*

</details>

---

## 5. What does this log?

*Predict the output · Medium*

```js
async function getTotal() {
  return 5;
}
console.log(getTotal());
```

- **A.** A Promise that resolves to 5
- **B.** `5`
- **C.** `undefined`
- **D.** It throws, because `getTotal` isn't awaited

<details>
<summary>Show answer</summary>

**A.** A Promise that resolves to 5

An `async` function always returns a promise, even when it returns a plain value. To get the 5, `await getTotal()` inside another async function or use `.then()`.

*Objective: Write asynchronous code with callbacks, promises and async/await, with try/catch.*

</details>

---

## 6. When the API returns 404, the error message never shows. Why?

*Spot the bug · Hard*

```js
try {
  const res = await fetch(url);
  const data = await res.json();
  renderShows(data);
} catch {
  showError("Something went wrong");
}
```

- **A.** `catch` needs a parameter, like `catch (err)`
- **B.** `res.json()` should not be awaited
- **C.** `fetch` only rejects on network failures; a 404 is a normal response, so check `res.ok` and throw yourself
- **D.** `try` doesn't work with `await`

<details>
<summary>Show answer</summary>

**C.** `fetch` only rejects on network failures; a 404 is a normal response, so check `res.ok` and throw yourself

`fetch` resolves for any HTTP response, including 404 and 500. Add `if (!res.ok) throw new Error(`Request failed: ${res.status}`);` before reading the body.

*Objective: Fetch data from a public API and render it, with loading and error states.*

</details>

---

## 7. This throws `TypeError: res.json is not a function`. What's missing?

*Spot the bug · Medium*

```js
async function loadShows(query) {
  const res = fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
  const data = await res.json();
  return data;
}
```

- **A.** The URL needs `http://` instead of `https://`
- **B.** `await` before `fetch(...)`, so `res` is the response and not a promise
- **C.** `return await data`
- **D.** The function should not be `async`

<details>
<summary>Show answer</summary>

**B.** `await` before `fetch(...)`, so `res` is the response and not a promise

Without `await`, `res` is a pending promise, and promises have no `.json()` method. Await the fetch first, then the body.

*Objective: Write asynchronous code with callbacks, promises and async/await, with try/catch.*

</details>

---

## 8. Your request to the weather API comes back with status `401`. What's the most likely cause?

*Concept · Easy*

- **A.** The API server crashed
- **B.** The request worked and returned no data
- **C.** The city you searched for doesn't exist
- **D.** Your API key is missing or wrong

<details>
<summary>Show answer</summary>

**D.** Your API key is missing or wrong

401 Unauthorized means the server doesn't know who you are: usually a missing or invalid key. 4xx codes mean the request has a problem; 5xx codes mean the server does.

*Objective: Explain how APIs work: HTTP methods, status codes, request and response, JSON.*

</details>

---

## 9. On a slow connection, users click Search and see a blank screen for three seconds, so they click again and again. What should you add?

*Scenario · Easy*

- **A.** Nothing; users should wait
- **B.** A second `fetch` call to make it faster
- **C.** A `setTimeout` of three seconds before showing results
- **D.** A loading state that shows "Loading…" (and disables the button) while the request is in flight

<details>
<summary>Show answer</summary>

**D.** A loading state that shows "Loading…" (and disables the button) while the request is in flight

Every request has three states to show: loading, success and error. A loading indicator tells users the app is working and stops duplicate requests.

*Objective: Fetch data from a public API and render it, with loading and error states.*

</details>

---

## 10. The browser says `The requested module './api.js' does not provide an export named 'default'`. How do you fix `main.js`?

*Spot the bug · Medium*

```js
// api.js
export function searchShows(query) { /* ... */ }

// main.js
import searchShows from "./api.js";
```

- **A.** Change it to `import { searchShows } from "./api.js";`
- **B.** Change it to `require("./api.js")`
- **C.** Remove `.js` from the path
- **D.** Rename the file to `api.mjs`

<details>
<summary>Show answer</summary>

**A.** Change it to `import { searchShows } from "./api.js";`

`export function` is a named export, so it's imported with braces and the same name. Only `export default` can be imported without braces.

*Objective: Use ES6+ features: destructuring, spread and rest, optional chaining, and ES modules.*

</details>
