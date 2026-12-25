# Week 14 quiz: Authentication, authorisation & security

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=14).

**This quiz checks that you can:**

- Explain authentication vs authorisation, and sessions vs tokens.
- Hash passwords with bcrypt and build sign-up and log-in.
- Issue and verify JWTs and store them safely in httpOnly cookies.
- Protect routes and restrict actions by user role.
- Apply security basics: input sanitisation, rate limiting, helmet, CORS and secret management.

---

## 1. A logged-in member tries to delete a book, which only librarians may do. Which status code fits?

*Scenario · Medium*

- **A.** `401 Unauthorized`
- **B.** `403 Forbidden`
- **C.** `404 Not Found`
- **D.** `400 Bad Request`

<details>
<summary>Show answer</summary>

**B.** `403 Forbidden`

401 means "we don't know who you are" (not logged in: an authentication problem). 403 means "we know who you are, and you're not allowed" (an authorisation problem).

*Objective: Explain authentication vs authorisation, and sessions vs tokens.*

</details>

---

## 2. Why hash passwords with bcrypt instead of storing them encrypted or with a fast hash like SHA-256?

*Concept · Medium*

- **A.** SHA-256 doesn't work in Node.js
- **B.** bcrypt hashes are shorter, so they save space
- **C.** Encrypted passwords can't be checked at log-in
- **D.** bcrypt is one-way, adds a salt and is deliberately slow, so stolen hashes are very expensive to crack

<details>
<summary>Show answer</summary>

**D.** bcrypt is one-way, adds a salt and is deliberately slow, so stolen hashes are very expensive to crack

Encryption can be reversed by anyone who gets the key. Fast hashes can be guessed billions of times a second. bcrypt's salt also means two users with the same password get different hashes.

*Objective: Hash passwords with bcrypt and build sign-up and log-in.*

</details>

---

## 3. At log-in, how do you check the password a member typed?

*Concept · Easy*

- **A.** Decrypt `user.passwordHash` and compare the text
- **B.** `password === user.passwordHash`
- **C.** `await bcrypt.hash(password, 10) === user.passwordHash`
- **D.** `await bcrypt.compare(password, user.passwordHash)`

<details>
<summary>Show answer</summary>

**D.** `await bcrypt.compare(password, user.passwordHash)`

Hashing the same password twice gives different results because of the random salt, so you can't compare hashes yourself. `compare` reads the salt from the stored hash and checks properly.

*Objective: Hash passwords with bcrypt and build sign-up and log-in.*

</details>

---

## 4. A JWT's payload contains `{ "userId": 7, "role": "member" }`. Can someone holding the token read it?

*Concept · Hard*

- **A.** Yes: the payload is only Base64URL-encoded, not encrypted, so never put secrets in it
- **B.** No: JWTs are encrypted with your secret
- **C.** Only if they also have the server's `JWT_SECRET`
- **D.** Only in the browser's DevTools

<details>
<summary>Show answer</summary>

**A.** Yes: the payload is only Base64URL-encoded, not encrypted, so never put secrets in it

Paste any JWT into jwt.io and you'll see its payload. The signature doesn't hide anything; it proves the token hasn't been changed.

*Objective: Issue and verify JWTs and store them safely in httpOnly cookies.*

</details>

---

## 5. A member edits their token's payload to say `"role": "librarian"`. What stops this from working?

*Scenario · Medium*

- **A.** The browser blocks edits to cookies
- **B.** Nothing; the server trusts the payload
- **C.** The server verifies the signature with its secret; the changed payload no longer matches, so `jwt.verify` throws
- **D.** The token expires immediately when edited

<details>
<summary>Show answer</summary>

**C.** The server verifies the signature with its secret; the changed payload no longer matches, so `jwt.verify` throws

The signature is computed from the header, payload and the server's secret. Without the secret, nobody can produce a valid signature for a changed payload. Always use `jwt.verify`, never just decode.

*Objective: Issue and verify JWTs and store them safely in httpOnly cookies.*

</details>

---

## 6. Why store the JWT in an `httpOnly` cookie rather than in `localStorage`?

*Concept · Medium*

- **A.** JavaScript can't read httpOnly cookies, so a cross-site scripting (XSS) attack can't steal the token
- **B.** httpOnly cookies never expire
- **C.** localStorage is deleted every time the page reloads
- **D.** httpOnly cookies make requests faster

<details>
<summary>Show answer</summary>

**A.** JavaScript can't read httpOnly cookies, so a cross-site scripting (XSS) attack can't steal the token

Any script running on your page can read localStorage, including an injected one. An httpOnly cookie is sent with requests automatically but is invisible to JavaScript. Add `secure` and `sameSite` too.

*Objective: Issue and verify JWTs and store them safely in httpOnly cookies.*

</details>

---

## 7. The React app on `localhost:5173` logs in to the API on `localhost:3000`. Log-in works, but the next request is treated as logged out because the cookie isn't sent. What's needed?

*Scenario · Hard*

- **A.** Run both apps on port 3000
- **B.** `cors({ origin: "*" })` on the API
- **C.** Store the token in localStorage instead
- **D.** `credentials: "include"` in the frontend `fetch`, and `cors({ origin: "http://localhost:5173", credentials: true })` on the API

<details>
<summary>Show answer</summary>

**D.** `credentials: "include"` in the frontend `fetch`, and `cors({ origin: "http://localhost:5173", credentials: true })` on the API

Different ports are different origins, so browsers don't send cookies unless both sides opt in. `origin: "*"` doesn't work with credentials: the API must name the allowed origin.

*Objective: Apply security basics: input sanitisation, rate limiting, helmet, CORS and secret management.*

</details>

---

## 8. The React app hides the Delete button from members. The API route is below. What's the security problem?

*Spot the bug · Medium*

```ts
router.delete("/books/:id", requireAuth, async (req, res) => {
  await bookService.remove(Number(req.params.id));
  res.status(204).end();
});
```

- **A.** `204` should be `200`
- **B.** Any logged-in member can call DELETE from Postman; the API itself must check the role (e.g. `requireRole("librarian")`)
- **C.** `requireAuth` should come after the handler
- **D.** There's no problem, because the button is hidden

<details>
<summary>Show answer</summary>

**B.** Any logged-in member can call DELETE from Postman; the API itself must check the role (e.g. `requireRole("librarian")`)

Hiding a button is a convenience, not security: anyone can send requests directly. Every permission rule must be enforced on the server.

*Objective: Protect routes and restrict actions by user role.*

</details>

---

## 9. Why add rate limiting to `POST /auth/login`?

*Concept · Easy*

- **A.** To slow down attackers trying thousands of passwords
- **B.** To make log-in faster for real users
- **C.** To stop users from logging in on two devices
- **D.** To reduce the size of the JWT

<details>
<summary>Show answer</summary>

**A.** To slow down attackers trying thousands of passwords

A limit such as 5 attempts per minute per IP barely affects real users but makes guessing passwords impractical. `express-rate-limit` adds it in a few lines.

*Objective: Apply security basics: input sanitisation, rate limiting, helmet, CORS and secret management.*

</details>

---

## 10. You notice `JWT_SECRET` was hard-coded in `auth.ts` and pushed to GitHub last week. What should you do?

*Scenario · Hard*

- **A.** Make the repository private; that's enough
- **B.** Delete the line in a new commit; that removes it
- **C.** Move it to an environment variable and replace it with a new secret, because the old one is still in the Git history
- **D.** Nothing, as long as nobody has used it yet

<details>
<summary>Show answer</summary>

**C.** Move it to an environment variable and replace it with a new secret, because the old one is still in the Git history

Once pushed, a secret must be treated as leaked: it stays in the history, and bots scan GitHub for keys. Rotate it (which logs everyone out) and keep secrets only in `.env` or the host's settings.

*Objective: Apply security basics: input sanitisation, rate limiting, helmet, CORS and secret management.*

</details>
