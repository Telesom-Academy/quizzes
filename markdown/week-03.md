# Week 3 quiz: CSS, Flexbox, Grid & responsive design

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=3).

**This quiz checks that you can:**

- Apply the box model, specificity and the cascade to style pages.
- Build one-dimensional layouts with Flexbox and two-dimensional layouts with Grid.
- Make layouts responsive with media queries and a mobile-first approach.
- Use CSS variables, Google Fonts and consistent spacing.
- Recreate a design from a Figma file or screenshot.

---

## 1. No `box-sizing` is set anywhere. How wide is the card on screen, including its border?

*Predict the output · Medium*

```css
.card {
  width: 200px;
  padding: 20px;
  border: 5px solid #ccc;
}
```

- **A.** 200px
- **B.** 225px
- **C.** 245px
- **D.** 250px

<details>
<summary>Show answer</summary>

**D.** 250px

The default is `box-sizing: content-box`, so `width` covers only the content. Padding and border are added on both sides: 200 + 20 + 20 + 5 + 5 = 250px.

*Objective: Apply the box model, specificity and the cascade to style pages.*

</details>

---

## 2. Many projects start with `* { box-sizing: border-box; }`. What does it change?

*Concept · Easy*

- **A.** `width` and `height` now include padding and border
- **B.** It removes all borders
- **C.** It adds a border to every element
- **D.** It stops elements from overflowing the page

<details>
<summary>Show answer</summary>

**A.** `width` and `height` now include padding and border

With `border-box`, a 200px-wide element stays 200px wide however much padding or border you add; the content area shrinks instead. That makes layouts much easier to predict.

*Objective: Apply the box model, specificity and the cascade to style pages.*

</details>

---

## 3. The HTML is `<p id="intro" class="lead">Welcome</p>`. What colour is the text?

*Predict the output · Medium*

```css
#intro { color: blue; }
.lead  { color: red; }
p      { color: green; }
```

- **A.** Black, because the rules cancel each other out
- **B.** Red
- **C.** Green
- **D.** Blue

<details>
<summary>Show answer</summary>

**D.** Blue

All three rules match, so specificity decides: an id beats a class, and a class beats an element selector. The order of the rules doesn't matter here.

*Objective: Apply the box model, specificity and the cascade to style pages.*

</details>

---

## 4. Both rules are in the same stylesheet, in this order. What background does `.btn` get?

*Predict the output · Easy*

```css
.btn { background: orange; }
/* ...100 lines later... */
.btn { background: teal; }
```

- **A.** Orange, because it was defined first
- **B.** Teal, because the later rule wins
- **C.** A mix of both colours
- **D.** Neither; the browser ignores duplicate rules

<details>
<summary>Show answer</summary>

**B.** Teal, because the later rule wins

When two rules have the same specificity, the cascade picks the one that comes last. This is a common source of "why isn't my style working?" bugs.

*Objective: Apply the box model, specificity and the cascade to style pages.*

</details>

---

## 5. A `.hero` container has `display: flex` (row direction). Which pair of properties centres its content horizontally and vertically?

*Concept · Easy*

- **A.** `justify-content: center` and `align-items: center`
- **B.** `text-align: center` and `vertical-align: middle`
- **C.** `margin: auto` and `padding: auto`
- **D.** `align-content: center` and `float: center`

<details>
<summary>Show answer</summary>

**A.** `justify-content: center` and `align-items: center`

In a row flex container, `justify-content` works along the main axis (horizontal) and `align-items` along the cross axis (vertical). The container also needs a height for vertical centring to be visible.

*Objective: Build one-dimensional layouts with Flexbox and two-dimensional layouts with Grid.*

</details>

---

## 6. The landing page needs a photo gallery laid out in rows and columns, with some photos spanning two columns. Which tool fits best?

*Scenario · Medium*

- **A.** Flexbox
- **B.** Floats
- **C.** CSS Grid
- **D.** Absolute positioning

<details>
<summary>Show answer</summary>

**C.** CSS Grid

Grid controls rows and columns at the same time, and items can span cells. Flexbox is one-dimensional: great for a row of buttons or a navbar, harder for a true grid.

*Objective: Build one-dimensional layouts with Flexbox and two-dimensional layouts with Grid.*

</details>

---

## 7. The gallery has 7 photos. How many rows does the grid create?

*Predict the output · Medium*

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
```

- **A.** 2
- **B.** 3
- **C.** 7
- **D.** 1

<details>
<summary>Show answer</summary>

**B.** 3

Three columns per row: 3 + 3 + 1. The seventh photo starts a third row, and Grid creates that row automatically.

*Objective: Build one-dimensional layouts with Flexbox and two-dimensional layouts with Grid.*

</details>

---

## 8. In a mobile-first stylesheet, how do you add a two-column layout for tablets and larger?

*Concept · Medium*

- **A.** Write the two-column layout first, then use `@media (max-width: 768px)` for phones
- **B.** Use `@media (width: 768px)`
- **C.** Make a separate stylesheet for every device
- **D.** Write the one-column phone layout first, then use `@media (min-width: 768px)` for the two-column layout

<details>
<summary>Show answer</summary>

**D.** Write the one-column phone layout first, then use `@media (min-width: 768px)` for the two-column layout

Mobile first means the base styles are for small screens, and `min-width` queries add to them as the screen grows. `width: 768px` would only match a screen exactly 768px wide.

*Objective: Make layouts responsive with media queries and a mobile-first approach.*

</details>

---

## 9. The button text isn't turning green. What's wrong?

*Spot the bug · Easy*

```css
:root {
  --brand: #0a7f5a;
}
.btn {
  color: --brand;
}
```

- **A.** Variables must be declared inside `.btn`
- **B.** `:root` should be `root`
- **C.** Variable names can't contain dashes
- **D.** You read a variable with `var(--brand)`, not `--brand`

<details>
<summary>Show answer</summary>

**D.** You read a variable with `var(--brand)`, not `--brand`

Declaring a custom property uses `--name`, but using it needs `var(--brand)`. The browser sees `color: --brand` as invalid and ignores the whole line.

*Objective: Use CSS variables, Google Fonts and consistent spacing.*

</details>

---

## 10. On a real phone, the page looks like a shrunken desktop site, and your `min-width`/`max-width` media queries never seem to trigger. It looks fine in DevTools' device mode. What is most likely missing?

*Scenario · Hard*

- **A.** `<meta name="viewport" content="width=device-width, initial-scale=1">` in the `<head>`
- **B.** A `<link>` to Google Fonts
- **C.** `box-sizing: border-box`
- **D.** A `max-width` on the `<body>`

<details>
<summary>Show answer</summary>

**A.** `<meta name="viewport" content="width=device-width, initial-scale=1">` in the `<head>`

Without the viewport meta tag, mobile browsers pretend the screen is about 980px wide and zoom out, so phone-sized media queries never match. Always include it in every page's `<head>`.

*Objective: Make layouts responsive with media queries and a mobile-first approach.*

</details>
