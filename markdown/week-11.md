# Week 11 quiz: Node.js, npm, Express & REST

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=11).

**This quiz checks that you can:**

- Explain what Node.js is and how a server handles requests.
- Create a basic HTTP server, then rebuild it with Express.
- Manage packages and scripts with npm, and use environment variables with dotenv.
- Design RESTful endpoints with correct methods, URLs and status codes.
- Test endpoints with Postman or Thunder Client, and run a TypeScript Node project with tsx.

---

## 1. What is Node.js?

*Concept · Easy*

- **A.** A JavaScript framework for building user interfaces
- **B.** A JavaScript runtime that runs JavaScript outside the browser, for servers and tools
- **C.** A database for storing JSON
- **D.** A newer version of JavaScript

<details>
<summary>Show answer</summary>

**B.** A JavaScript runtime that runs JavaScript outside the browser, for servers and tools

Node.js takes the V8 engine from Chrome and adds access to files, the network and the operating system. React is the UI library; Express is a framework that runs on Node.

*Objective: Explain what Node.js is and how a server handles requests.*

</details>

---

## 2. `node server.js` crashes with `ReferenceError: document is not defined`. Why?

*Spot the bug · Easy*

```js
const title = document.querySelector("h1");
```

- **A.** `document` is a browser API; a Node server has no page or DOM
- **B.** You need to `npm install document`
- **C.** The file must be named `server.mjs`
- **D.** `querySelector` only works with ids

<details>
<summary>Show answer</summary>

**A.** `document` is a browser API; a Node server has no page or DOM

Node runs JavaScript, but not in a browser: there is no `window`, `document` or DOM. A server sends data (like JSON) to the browser, which renders it.

*Objective: Explain what Node.js is and how a server handles requests.*

</details>

---

## 3. A teammate clones the library API. It has `package.json` but no `node_modules` folder. What should they run first?

*Scenario · Easy*

- **A.** `npm run build` and then copy `node_modules` from you
- **B.** `npm init`
- **C.** `npm install`
- **D.** `git pull node_modules`

<details>
<summary>Show answer</summary>

**C.** `npm install`

`npm install` reads `package.json` (and `package-lock.json`) and downloads every dependency. `node_modules` is never committed: it's huge, and anyone can recreate it.

*Objective: Manage packages and scripts with npm, and use environment variables with dotenv.*

</details>

---

## 4. You run `npm install -D tsx`. Where does `tsx` go, and why?

*Concept · Medium*

- **A.** `dependencies`, because every package goes there
- **B.** `devDependencies`, because it's only needed while developing, not to run the app in production
- **C.** A global folder, available to every project
- **D.** `scripts`, because it runs code

<details>
<summary>Show answer</summary>

**B.** `devDependencies`, because it's only needed while developing, not to run the app in production

`-D` (`--save-dev`) marks tools like tsx, Vitest and TypeScript as development-only. Packages the running app needs, like Express, go in `dependencies`.

*Objective: Manage packages and scripts with npm, and use environment variables with dotenv.*

</details>

---

## 5. The API needs a database password. Where should it go?

*Scenario · Medium*

- **A.** In the README, so teammates know it
- **B.** Directly in `server.ts`, so it's easy to find
- **C.** In `package.json` under `config`
- **D.** In a `.env` file that's listed in `.gitignore`, read in code with `process.env.DATABASE_URL`

<details>
<summary>Show answer</summary>

**D.** In a `.env` file that's listed in `.gitignore`, read in code with `process.env.DATABASE_URL`

Secrets never go in committed files: anything pushed to GitHub can be read, and stays in the history. Commit a `.env.example` with placeholder values so teammates know which variables to set.

*Objective: Manage packages and scripts with npm, and use environment variables with dotenv.*

</details>

---

## 6. What does `GET /books/42` return?

*Predict the output · Medium*

```js
app.get("/books/:id", (req, res) => {
  res.json({ id: req.params.id, type: typeof req.params.id });
});
```

- **A.** A 404, because the route expects `/books/:id` literally
- **B.** `{"id":42,"type":"number"}`
- **C.** `{"id":":id","type":"string"}`
- **D.** `{"id":"42","type":"string"}`

<details>
<summary>Show answer</summary>

**D.** `{"id":"42","type":"string"}`

Route parameters always arrive as strings, because they come from the URL. Convert with `Number(req.params.id)` before comparing with numeric ids, or `===` will never match.

*Objective: Create a basic HTTP server, then rebuild it with Express.*

</details>

---

## 7. A client calls `GET /books?genre=poetry`. How does the route read `poetry`?

*Concept · Easy*

- **A.** `req.query.genre`
- **B.** `req.params.genre`
- **C.** `req.body.genre`
- **D.** `req.headers.genre`

<details>
<summary>Show answer</summary>

**A.** `req.query.genre`

Everything after `?` is the query string, in `req.query`. `req.params` holds route parameters like `:id`, and `req.body` holds data sent in a POST or PATCH body.

*Objective: Create a basic HTTP server, then rebuild it with Express.*

</details>

---

## 8. `POST /books` successfully creates a new book. Which status code should the API return?

*Concept · Easy*

- **A.** `204 No Content`
- **B.** `200 OK`
- **C.** `201 Created`
- **D.** `302 Found`

<details>
<summary>Show answer</summary>

**C.** `201 Created`

201 means a new resource was created; return it in the body too. 200 is for successful reads and updates, and 204 suits a successful DELETE with nothing to return.

*Objective: Design RESTful endpoints with correct methods, URLs and status codes.*

</details>

---

## 9. Which endpoint follows REST conventions for deleting book 7?

*Concept · Easy*

- **A.** `DELETE /books/7`
- **B.** `GET /deleteBook?id=7`
- **C.** `POST /books/7/delete`
- **D.** `DELETE /books?id=all`

<details>
<summary>Show answer</summary>

**A.** `DELETE /books/7`

In REST, the URL names the resource (`/books/7`) and the HTTP method says what to do with it. Verbs don't go in the URL, and a GET must never change data.

*Objective: Design RESTful endpoints with correct methods, URLs and status codes.*

</details>

---

## 10. A librarian wants to change only the number of copies of book 7. The client sends `{ "copies": 5 }`. Which request fits?

*Scenario · Medium*

- **A.** `GET /books/7?copies=5`
- **B.** `PUT /books/7`, which updates only the fields sent
- **C.** `POST /books`
- **D.** `PATCH /books/7`, which updates only the fields sent

<details>
<summary>Show answer</summary>

**D.** `PATCH /books/7`, which updates only the fields sent

PATCH means a partial update. PUT means "replace the whole resource with this", so a PUT with only `copies` would be expected to wipe the title and author.

*Objective: Design RESTful endpoints with correct methods, URLs and status codes.*

</details>
