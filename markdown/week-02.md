# Week 2 quiz: How the web works, HTML & accessibility

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=2).

**This quiz checks that you can:**

- Explain how a browser requests and renders a page (DNS, HTTP, client and server).
- Describe the role of HTML, CSS and JavaScript.
- Structure pages with semantic HTML: headings, lists, links, images, tables and forms.
- Apply basic accessibility: alt text, labels, heading order and keyboard navigation.
- Use browser DevTools to inspect elements and network requests.

---

## 1. You type `hiilcafe.com` into the browser. What has to happen before the browser can send its HTTP request?

*Concept · Easy*

- **A.** The server sends the HTML to the browser
- **B.** The browser runs the page's JavaScript
- **C.** A DNS lookup turns the domain name into an IP address
- **D.** The browser downloads the CSS file

<details>
<summary>Show answer</summary>

**C.** A DNS lookup turns the domain name into an IP address

Computers find each other by IP address. DNS translates the domain name into an IP address first; only then can the browser connect to the server and request the page.

*Objective: Explain how a browser requests and renders a page (DNS, HTTP, client and server).*

</details>

---

## 2. In the Network panel, the request for `menu.html` shows status `404`. What does that mean?

*Concept · Easy*

- **A.** The server could not find the requested file
- **B.** The server crashed while building the page
- **C.** The page loaded successfully
- **D.** The user is not logged in

<details>
<summary>Show answer</summary>

**A.** The server could not find the requested file

404 means Not Found: the server is working but has nothing at that path. Often the file name or link is misspelled. A server error would be 500, and a successful load is 200.

*Objective: Explain how a browser requests and renders a page (DNS, HTTP, client and server).*

</details>

---

## 3. The café wants a button that shows a "Thank you!" message when clicked. Which part of the page is responsible for that behaviour?

*Concept · Easy*

- **A.** HTML
- **B.** CSS
- **C.** The web server
- **D.** JavaScript

<details>
<summary>Show answer</summary>

**D.** JavaScript

HTML gives the page its structure and content, CSS controls how it looks, and JavaScript adds behaviour, like reacting to a click.

*Objective: Describe the role of HTML, CSS and JavaScript.*

</details>

---

## 4. Which element should wrap the site's main menu links (Home, Menu, Contact)?

*Concept · Easy*

- **A.** `<div class="menu">`
- **B.** `<nav>`
- **C.** `<section>`
- **D.** `<header>` with no other wrapper

<details>
<summary>Show answer</summary>

**B.** `<nav>`

`<nav>` tells browsers and screen readers that these are the main navigation links, so users can jump straight to them. A `<div>` carries no meaning.

*Objective: Structure pages with semantic HTML: headings, lists, links, images, tables and forms.*

</details>

---

## 5. Lighthouse flags this image as an accessibility problem. What's wrong?

*Spot the bug · Easy*

```html
<img src="images/sambusa.jpg">
```

- **A.** It has no `alt` text, so screen-reader users don't know what it shows
- **B.** It needs a `width` attribute
- **C.** The `src` path must start with `/`
- **D.** `<img>` must have a closing `</img>` tag

<details>
<summary>Show answer</summary>

**A.** It has no `alt` text, so screen-reader users don't know what it shows

Screen readers read the `alt` text aloud. Add something like `alt="Plate of sambusa"`. For a purely decorative image, use an empty `alt=""` so it is skipped.

*Objective: Apply basic accessibility: alt text, labels, heading order and keyboard navigation.*

</details>

---

## 6. A screen reader announces this field only as "edit text". How do you fix it?

*Spot the bug · Medium*

```html
<p>Email</p>
<input type="email" id="email">
```

- **A.** Change `type="email"` to `type="text"`
- **B.** Add `placeholder="Email"` and remove the `<p>`
- **C.** Change the `<p>` to `<label for="email">Email</label>`
- **D.** Wrap both elements in a `<div>`

<details>
<summary>Show answer</summary>

**C.** Change the `<p>` to `<label for="email">Email</label>`

A `<label>` whose `for` matches the input's `id` is linked to the field: screen readers announce it, and clicking the label focuses the input. A placeholder disappears when you type and is not a reliable label.

*Objective: Apply basic accessibility: alt text, labels, heading order and keyboard navigation.*

</details>

---

## 7. A page has one `<h1>` for the café name, then jumps straight to `<h4>` for each menu section. Why is that a problem?

*Concept · Medium*

- **A.** `<h4>` text is too small to read
- **B.** Skipping levels breaks the page outline that screen-reader users navigate by
- **C.** Browsers only allow `<h1>` to `<h3>`
- **D.** It is not a problem, as long as it looks right

<details>
<summary>Show answer</summary>

**B.** Skipping levels breaks the page outline that screen-reader users navigate by

Headings form an outline, and screen-reader users often jump between them. Go down one level at a time (`h1` → `h2` → `h3`). Change the size with CSS, not by picking a different heading level.

*Objective: Apply basic accessibility: alt text, labels, heading order and keyboard navigation.*

</details>

---

## 8. The Order button is `<div class="btn" onclick="order()">Order</div>`. A user who navigates with the keyboard can't reach it with Tab. What's the best fix?

*Scenario · Medium*

- **A.** Add `cursor: pointer` in CSS
- **B.** Add a `title` attribute to the div
- **C.** Make the text bold so it stands out
- **D.** Use `<button type="button" onclick="order()">Order</button>` instead

<details>
<summary>Show answer</summary>

**D.** Use `<button type="button" onclick="order()">Order</button>` instead

A `<div>` is not focusable and doesn't respond to Enter or Space. A real `<button>` gets keyboard focus and activation for free, and screen readers announce it as a button.

*Objective: Apply basic accessibility: alt text, labels, heading order and keyboard navigation.*

</details>

---

## 9. The logo doesn't appear on the page. Which DevTools panel shows whether the image file failed to download?

*Concept · Easy*

- **A.** Elements
- **B.** Application
- **C.** Sources
- **D.** Network

<details>
<summary>Show answer</summary>

**D.** Network

The Network panel lists every file the page requested with its status code, so a failed image shows up there, often in red with a 404. Elements shows the HTML, not whether downloads succeeded.

*Objective: Use browser DevTools to inspect elements and network requests.*

</details>

---

## 10. The Contact page needs to show opening hours for each day of the week. Which markup fits best?

*Scenario · Medium*

- **A.** A `<table>` with `<th>` headings for Day and Hours
- **B.** Seven `<h2>` elements, one per day
- **C.** A `<div>` per day, positioned with CSS
- **D.** One long `<p>` with line breaks (`<br>`)

<details>
<summary>Show answer</summary>

**A.** A `<table>` with `<th>` headings for Day and Hours

Opening hours are tabular data: rows (days) and columns (day, hours). A `<table>` with `<th>` headers lets screen readers announce which column each value belongs to. Tables are for data like this, not for page layout.

*Objective: Structure pages with semantic HTML: headings, lists, links, images, tables and forms.*

</details>
