# Week 9 quiz: State, forms, effects & routing

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=9).

**This quiz checks that you can:**

- Manage component state with useState and update it immutably.
- Handle events and build controlled forms with validation.
- Lift state up and share it between sibling components.
- Use useEffect to fetch data, and explain dependency arrays and cleanup.
- Build multi-page apps with React Router, including dynamic routes.
- Style React apps quickly with Tailwind CSS.

---

## 1. Clicking Add puts the expense in the array, but the list on screen doesn't update. Why?

*Spot the bug · Medium*

```jsx
function addExpense(expense) {
  expenses.push(expense);
  setExpenses(expenses);
}
```

- **A.** The function needs to be `async`
- **B.** `setExpenses` must be called before `push`
- **C.** State can't hold arrays
- **D.** `push` changes the same array, so React sees no new value and doesn't re-render; use `setExpenses([...expenses, expense])`

<details>
<summary>Show answer</summary>

**D.** `push` changes the same array, so React sees no new value and doesn't re-render; use `setExpenses([...expenses, expense])`

React compares the old and new state. Passing the same array (even with new contents) looks unchanged. Always create a new array or object when updating state.

*Objective: Manage component state with useState and update it immutably.*

</details>

---

## 2. `count` starts at 0. After one click on the button, what is `count`?

*Predict the output · Hard*

```jsx
const [count, setCount] = useState(0);

function addThree() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}

<button onClick={addThree}>+3</button>
```

- **A.** 0
- **B.** 1
- **C.** 3
- **D.** It causes an infinite loop

<details>
<summary>Show answer</summary>

**B.** 1

During this click, `count` is 0 in all three lines, so each asks for 0 + 1. Use the updater form, `setCount((c) => c + 1)`, which always works from the latest value.

*Objective: Manage component state with useState and update it immutably.*

</details>

---

## 3. Users can't type in this input. What's missing?

*Spot the bug · Easy*

```jsx
const [name, setName] = useState("");

<input value={name} />
```

- **A.** An `onChange` that calls `setName(e.target.value)`
- **B.** `type="text"`
- **C.** A `defaultValue` instead of `value`, plus `useEffect`
- **D.** A `<form>` around the input

<details>
<summary>Show answer</summary>

**A.** An `onChange` that calls `setName(e.target.value)`

A controlled input always shows the state value. Without `onChange` updating state, every keystroke is thrown away and the field stays empty.

*Objective: Handle events and build controlled forms with validation.*

</details>

---

## 4. When the form is submitted, the page reloads and the new expense disappears. What's missing in `handleSubmit`?

*Spot the bug · Easy*

```jsx
function handleSubmit(e) {
  addExpense({ title, amount: Number(amount) });
}

<form onSubmit={handleSubmit}>...</form>
```

- **A.** `e.stopPropagation()`
- **B.** `return false` at the end
- **C.** `e.preventDefault()` at the start
- **D.** `window.location.reload()`

<details>
<summary>Show answer</summary>

**C.** `e.preventDefault()` at the start

By default, a browser submits a form by loading a new page. `e.preventDefault()` stops that so your React code handles the data. Returning false doesn't work in React.

*Objective: Handle events and build controlled forms with validation.*

</details>

---

## 5. `CategoryFilter` and `ExpenseList` are siblings inside `App`. The list must show only the category picked in the filter. Where should the selected category's state live?

*Scenario · Medium*

- **A.** In `CategoryFilter`, and `ExpenseList` reads it directly
- **B.** In `App`, passed down to both as props (with a setter for the filter)
- **C.** In both components, kept in sync with `useEffect`
- **D.** In a global variable outside React

<details>
<summary>Show answer</summary>

**B.** In `App`, passed down to both as props (with a setter for the filter)

Siblings can't read each other's state. Lift it to their closest common parent, then pass the value to the list and the setter to the filter.

*Objective: Lift state up and share it between sibling components.*

</details>

---

## 6. The first search works, but typing a new search term never loads new results. Why?

*Spot the bug · Medium*

```jsx
useEffect(() => {
  fetchShows(query).then(setShows);
}, []);
```

- **A.** The effect needs to return `fetchShows`
- **B.** `useEffect` can't call functions that return promises
- **C.** `setShows` must be called with `await`
- **D.** The dependency array is empty, so the effect runs only once; it should be `[query]`

<details>
<summary>Show answer</summary>

**D.** The dependency array is empty, so the effect runs only once; it should be `[query]`

The dependency array tells React when to run the effect again. With `[query]`, it re-runs whenever `query` changes. `[]` means "only after the first render".

*Objective: Use useEffect to fetch data, and explain dependency arrays and cleanup.*

</details>

---

## 7. What happens when this component renders?

*Predict the output · Hard*

```jsx
const [count, setCount] = useState(0);

useEffect(() => {
  setCount(count + 1);
});
```

- **A.** `count` becomes 1 and stays there
- **B.** `count` becomes 2 because of Strict Mode, then stops
- **C.** Nothing; effects don't run without a dependency array
- **D.** It loops: every render runs the effect, which changes state, which causes another render

<details>
<summary>Show answer</summary>

**D.** It loops: every render runs the effect, which changes state, which causes another render

With no dependency array, the effect runs after every render. Setting state causes a render, so it never stops (React eventually throws "Maximum update depth exceeded").

*Objective: Use useEffect to fetch data, and explain dependency arrays and cleanup.*

</details>

---

## 8. An effect starts a `setInterval` that updates a clock every second. Why return a cleanup function that calls `clearInterval`?

*Concept · Medium*

- **A.** It runs before the effect re-runs and when the component is removed, so old timers don't keep running
- **B.** It makes the interval run faster
- **C.** It's required by React for every effect, or the app won't compile
- **D.** It saves the timer in localStorage

<details>
<summary>Show answer</summary>

**A.** It runs before the effect re-runs and when the component is removed, so old timers don't keep running

Without cleanup, each re-run adds another timer, and timers keep running after the component is gone. Cleanup undoes what the effect set up: timers, subscriptions, event listeners.

*Objective: Use useEffect to fetch data, and explain dependency arrays and cleanup.*

</details>

---

## 9. The route is `<Route path="/shows/:id" element={<ShowDetails />} />`. How does `ShowDetails` get the id from `/shows/169`?

*Concept · Easy*

- **A.** `window.location.id`
- **B.** `props.id`
- **C.** `const { id } = useParams();`
- **D.** `useState("/shows/:id")`

<details>
<summary>Show answer</summary>

**C.** `const { id } = useParams();`

`useParams` returns the dynamic parts of the URL. Note that `id` is the string `"169"`; convert it with `Number(id)` if you need a number.

*Objective: Build multi-page apps with React Router, including dynamic routes.*

</details>

---

## 10. How wide is this card on a 375px phone and on a 1280px laptop?

*Predict the output · Medium*

```jsx
<div className="w-full md:w-1/2">...</div>
```

- **A.** Full width on the phone, half width on the laptop
- **B.** Half width on both
- **C.** Half width on the phone, full width on the laptop
- **D.** Full width on both

<details>
<summary>Show answer</summary>

**A.** Full width on the phone, half width on the laptop

Tailwind is mobile-first: unprefixed classes apply everywhere, and `md:` classes apply from 768px up. So `w-full` on small screens, `w-1/2` from tablets up.

*Objective: Style React apps quickly with Tailwind CSS.*

</details>
