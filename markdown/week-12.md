# Week 12 quiz: Middleware, MVC, validation & error handling

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=12).

**This quiz checks that you can:**

- Write custom middleware and use common middleware (cors, morgan, express.json).
- Organise an API with routes, controllers and services (MVC).
- Validate request data with a schema library such as Zod.
- Handle errors with a global error middleware, custom error classes and 404 routes.
- Treat errors differently in development and production, and write API tests with Vitest and Supertest.

---

## 1. After adding this logger, every request hangs in Postman and never gets a response. Why?

*Spot the bug · Easy*

```ts
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
});
```

- **A.** It never calls `next()`, so the request never reaches the routes
- **B.** `console.log` blocks the server
- **C.** Middleware must be `async`
- **D.** `req.url` doesn't exist in Express

<details>
<summary>Show answer</summary>

**A.** It never calls `next()`, so the request never reaches the routes

Middleware must either send a response or call `next()` to pass the request on. Otherwise the request just waits until the client gives up.

*Objective: Write custom middleware and use common middleware (cors, morgan, express.json).*

</details>

---

## 2. A client calls `GET /health`. Does `logger` log it?

*Predict the output · Medium*

```ts
app.get("/health", (req, res) => res.send("ok"));
app.use(logger);
app.use("/books", booksRouter);
```

- **A.** Yes, but only in development
- **B.** Yes: `app.use` middleware always runs first, wherever it's written
- **C.** No: Express runs middleware in order, and the `/health` route responds before reaching `logger`
- **D.** No, because `logger` only runs for `/books`

<details>
<summary>Show answer</summary>

**C.** No: Express runs middleware in order, and the `/health` route responds before reaching `logger`

Order matters in Express: each request goes down the list until something responds. Put app-wide middleware like `express.json()`, `cors()` and loggers before your routes.

*Objective: Write custom middleware and use common middleware (cors, morgan, express.json).*

</details>

---

## 3. The library API is split into routes → controllers → services. Which layer should never touch `req` or `res`?

*Concept · Medium*

- **A.** Controllers
- **B.** Services
- **C.** Routes
- **D.** All three use them equally

<details>
<summary>Show answer</summary>

**B.** Services

Controllers translate HTTP (read `req`, send `res`). Services hold the business logic and data access, taking plain values like `createLoan(memberId, bookId)`. That makes them reusable and easy to test.

*Objective: Organise an API with routes, controllers and services (MVC).*

</details>

---

## 4. What does this log?

*Predict the output · Medium*

```ts
const Book = z.object({
  title: z.string().min(1),
  copies: z.number().int().min(0),
});

const result = Book.safeParse({ title: "Maps", copies: "3" });
console.log(result.success);
```

- **A.** `"3"`
- **B.** `true`
- **C.** It throws a `ZodError`
- **D.** `false`

<details>
<summary>Show answer</summary>

**D.** `false`

`"3"` is a string, not a number, so validation fails. `safeParse` never throws: it returns `{ success: false, error }`, which the controller turns into a 400 response.

*Objective: Validate request data with a schema library such as Zod.*

</details>

---

## 5. A client sends `PATCH /books/7` with only `{ "title": "New title" }`, but the book's `copies` is reset to 1. Why?

*Spot the bug · Hard*

```ts
const CreateBook = z.object({
  title: z.string().min(1),
  copies: z.number().int().min(0).default(1),
});

const UpdateBook = CreateBook.partial();
```

- **A.** `z.number()` turns missing values into 1
- **B.** `.partial()` makes every field required
- **C.** PATCH requests can't be validated with Zod
- **D.** `.partial()` keeps the `.default(1)`, so a missing `copies` is filled in as 1; build the update schema from fields without defaults

<details>
<summary>Show answer</summary>

**D.** `.partial()` keeps the `.default(1)`, so a missing `copies` is filled in as 1; build the update schema from fields without defaults

A default fills in any missing value, which is right when creating a book and wrong for a partial update. Define the fields once without defaults, then add `.default()` only in the create schema.

*Objective: Validate request data with a schema library such as Zod.*

</details>

---

## 6. Errors still come back as Express's default HTML page instead of this JSON. Why?

*Spot the bug · Medium*

```ts
app.use((err, req, res) => {
  res.status(err.status ?? 500).json({ error: err.message });
});
```

- **A.** Error middleware must take exactly four parameters: `(err, req, res, next)`
- **B.** Error middleware must be registered first
- **C.** `res.json` doesn't work in middleware
- **D.** `err.status` should be `err.code`

<details>
<summary>Show answer</summary>

**A.** Error middleware must take exactly four parameters: `(err, req, res, next)`

Express recognises error middleware by its four parameters. With three, it's treated as normal middleware, and Express skips it when handling errors.

*Objective: Handle errors with a global error middleware, custom error classes and 404 routes.*

</details>

---

## 7. Where does the catch-all handler that returns `404 Not found` for unknown URLs go?

*Concept · Medium*

- **A.** Inside every controller
- **B.** Before all routes, so it runs first
- **C.** After all routes, and before the global error handler
- **D.** After the global error handler

<details>
<summary>Show answer</summary>

**C.** After all routes, and before the global error handler

A request only reaches the catch-all if no route matched. If it came first, every request would get a 404. The error handler goes last so it can catch errors from everything above it.

*Objective: Handle errors with a global error middleware, custom error classes and 404 routes.*

</details>

---

## 8. The library API uses Express 5. An `async` handler awaits a database call that throws, and there's no `try/catch`. What happens?

*Scenario · Hard*

- **A.** Express 5 passes the rejected promise to the global error handler, which sends the error response
- **B.** The server crashes
- **C.** The request hangs forever
- **D.** Express returns `200` with an empty body

<details>
<summary>Show answer</summary>

**A.** Express 5 passes the rejected promise to the global error handler, which sends the error response

Express 5 catches rejected promises from handlers and calls `next(err)` for you. In Express 4 you had to catch async errors yourself, which is why older tutorials wrap every handler in `try/catch`.

*Objective: Handle errors with a global error middleware, custom error classes and 404 routes.*

</details>

---

## 9. Why should the error response include `err.stack` in development but not in production?

*Concept · Medium*

- **A.** It makes production responses faster
- **B.** Stack traces are too long for JSON
- **C.** Production servers can't create stack traces
- **D.** Stack traces help you debug, but in production they reveal file paths and internals to attackers

<details>
<summary>Show answer</summary>

**D.** Stack traces help you debug, but in production they reveal file paths and internals to attackers

In production, send a safe message ("Something went wrong") and log the details on the server. Check `process.env.NODE_ENV` to decide what to include.

*Objective: Treat errors differently in development and production, and write API tests with Vitest and Supertest.*

</details>

---

## 10. In an API test, what does Supertest's `request(app).post("/books").send({...})` do?

*Concept · Medium*

- **A.** Calls the controller function directly, skipping middleware
- **B.** Sends a real HTTP request to your Express app without you starting a server on a port
- **C.** Opens Postman and runs the request
- **D.** Sends the request to the live production API

<details>
<summary>Show answer</summary>

**B.** Sends a real HTTP request to your Express app without you starting a server on a port

Supertest runs the whole app (middleware, validation, routes, error handler) in the test process. You then check the result with Vitest, like `expect(res.status).toBe(201)`.

*Objective: Treat errors differently in development and production, and write API tests with Vitest and Supertest.*

</details>
