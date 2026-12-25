# Week 8 quiz: React fundamentals

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=8).

**This quiz checks that you can:**

- Explain what React is and why teams use component-based UIs.
- Create a React project with Vite and explain its folder structure.
- Write JSX and build reusable function components.
- Pass data between components with props, including children.
- Render lists with keys, and render content conditionally.

---

## 1. Why do teams build UIs out of components?

*Concept · Easy*

- **A.** Each piece of UI is written once and reused, so a change in one place updates it everywhere
- **B.** Components make pages load without JavaScript
- **C.** Components replace the need for CSS
- **D.** Search engines require components

<details>
<summary>Show answer</summary>

**A.** Each piece of UI is written once and reused, so a change in one place updates it everywhere

A `ProductCard` written once can render 50 products. Fix a bug or change its design in one file, and every card updates. Components also let several people work on different parts at once.

*Objective: Explain what React is and why teams use component-based UIs.*

</details>

---

## 2. In a new Vite + React project, which file puts `<App />` into the `<div id="root">` of `index.html`?

*Concept · Easy*

- **A.** `src/App.jsx`
- **B.** `package.json`
- **C.** `vite.config.js`
- **D.** `src/main.jsx`

<details>
<summary>Show answer</summary>

**D.** `src/main.jsx`

`main.jsx` is the entry point: it calls `createRoot(document.getElementById("root")).render(<App />)`. `App.jsx` is just the top component, and `vite.config.js` configures the build tool.

*Objective: Create a React project with Vite and explain its folder structure.*

</details>

---

## 3. React warns about this JSX. What needs to change?

*Spot the bug · Easy*

```jsx
<label class="label" for="email">Email</label>
```

- **A.** Use `styleName` and `forName`
- **B.** Use `className` and `htmlFor`
- **C.** Labels aren't allowed in JSX
- **D.** Wrap the text in curly braces: `{Email}`

<details>
<summary>Show answer</summary>

**B.** Use `className` and `htmlFor`

JSX is JavaScript, where `class` and `for` are reserved words. React uses `className` and `htmlFor` instead.

*Objective: Write JSX and build reusable function components.*

</details>

---

## 4. This component won't compile. Why?

*Spot the bug · Medium*

```jsx
function Card() {
  return (
    <h2>Shaah</h2>
    <p>Spiced tea, $1</p>
  );
}
```

- **A.** A component must return one parent element; wrap both in `<>...</>` or a `<div>`
- **B.** The `return` needs to be on one line
- **C.** `<h2>` isn't allowed inside a component
- **D.** The component name must be lowercase

<details>
<summary>Show answer</summary>

**A.** A component must return one parent element; wrap both in `<>...</>` or a `<div>`

JSX compiles to a single function call, so a component returns one element. A fragment (`<>...</>`) groups siblings without adding an extra element to the page.

*Objective: Write JSX and build reusable function components.*

</details>

---

## 5. `<productCard />` renders nothing and the console warns about an unrecognised tag. What's wrong?

*Spot the bug · Medium*

```jsx
function productCard() {
  return <div className="card">Rice</div>;
}

// in App:
<productCard />
```

- **A.** Components must be exported before use
- **B.** `className` should be `class`
- **C.** Component names must start with a capital letter; lowercase tags are treated as HTML elements
- **D.** Self-closing tags aren't allowed for components

<details>
<summary>Show answer</summary>

**C.** Component names must start with a capital letter; lowercase tags are treated as HTML elements

React treats `<productCard>` as an HTML tag like `<div>`. Rename it `ProductCard`, and React calls your function instead.

*Objective: Write JSX and build reusable function components.*

</details>

---

## 6. What text appears on the page?

*Predict the output · Easy*

```jsx
function Greeting({ name = "friend" }) {
  return <p>Hello, {name}!</p>;
}

// in App:
<Greeting />
<Greeting name="Hodan" />
```

- **A.** Hello, ! and Hello, Hodan!
- **B.** Hello, friend! and Hello, Hodan!
- **C.** Hello, {name}! twice
- **D.** Hello, friend! twice

<details>
<summary>Show answer</summary>

**B.** Hello, friend! and Hello, Hodan!

Props arrive as one object, here destructured into `name`. When no `name` prop is passed, the default value is used.

*Objective: Pass data between components with props, including children.*

</details>

---

## 7. In `<Card><h2>Tea</h2></Card>`, how does `Card` show the `<h2>`?

*Concept · Medium*

- **A.** It reads `document.querySelector("h2")`
- **B.** It's shown automatically, with no code in `Card`
- **C.** It must be passed as `<Card content={<h2>Tea</h2>} />` instead
- **D.** It reads `props.children` and renders it, for example `<div className="card">{children}</div>`

<details>
<summary>Show answer</summary>

**D.** It reads `props.children` and renders it, for example `<div className="card">{children}</div>`

Whatever you put between a component's tags arrives as the `children` prop. That's how wrapper components like cards, modals and layouts work.

*Objective: Pass data between components with props, including children.*

</details>

---

## 8. React warns: "Each child in a list should have a unique key prop." Which key is best for a list of products from your data file?

*Concept · Medium*

- **A.** `key={product.name}`, even though two products share a name
- **B.** `key={index}` from `map`
- **C.** `key={Math.random()}`
- **D.** `key={product.id}`

<details>
<summary>Show answer</summary>

**D.** `key={product.id}`

Keys tell React which item is which between renders. A stable, unique id is best. Indexes break when the list is sorted or filtered, random keys change every render, and duplicate names aren't unique.

*Objective: Render lists with keys, and render content conditionally.*

</details>

---

## 9. The cart is empty, so `count` is `0`. What does this render?

*Predict the output · Hard*

```jsx
<div>
  {count && <p>{count} items in your cart</p>}
</div>
```

- **A.** A `0` on the page
- **B.** Nothing
- **C.** `0 items in your cart`
- **D.** `false`

<details>
<summary>Show answer</summary>

**A.** A `0` on the page

`0 && ...` evaluates to `0`, and React renders numbers, so a stray 0 appears. Use `count > 0 && ...` or a ternary.

*Objective: Render lists with keys, and render content conditionally.*

</details>

---

## 10. The product grid is empty, though `products` has 12 items. Why?

*Spot the bug · Medium*

```jsx
<div className="grid">
  {products.map((p) => {
    <ProductCard key={p.id} product={p} />;
  })}
</div>
```

- **A.** `key` must come after `product`
- **B.** `map` can't be used inside JSX
- **C.** The arrow function uses curly braces but has no `return`, so `map` returns `undefined` for every item
- **D.** `products` needs to be spread: `{...products.map()}`

<details>
<summary>Show answer</summary>

**C.** The arrow function uses curly braces but has no `return`, so `map` returns `undefined` for every item

With `{ }` you need `return <ProductCard ... />`. Or use parentheses, `(p) => (<ProductCard ... />)`, which return automatically.

*Objective: Render lists with keys, and render content conditionally.*

</details>
