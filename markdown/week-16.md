# Week 16 quiz: Building with Claude and Claude Code

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=16).

**This quiz checks that you can:**

- Explain how large language models work at a high level, including tokens, context windows and why models make mistakes.
- Write effective prompts: clear goals, context, examples, constraints and a requested output format.
- Use Claude to plan features, explain unfamiliar code, debug errors and write tests.
- Use Claude Code in the terminal to read a codebase, make multi-file changes and run commands, guided by a CLAUDE.md file.
- Review AI-written code for bugs, security issues and maintainability before committing it.
- Discuss responsible use: privacy, licensing, over-reliance and what employers expect.

---

## 1. What is a model's context window?

*Concept · Medium*

- **A.** The window in the app where you type
- **B.** The time limit for a single answer
- **C.** The list of websites the model was trained on
- **D.** The amount of text (measured in tokens) the model can consider at once: your messages, files and its own replies

<details>
<summary>Show answer</summary>

**D.** The amount of text (measured in tokens) the model can consider at once: your messages, files and its own replies

Everything in the conversation uses up the context window. In a very long session, starting fresh with a short summary of what matters often gives better results.

*Objective: Explain how large language models work at a high level, including tokens, context windows and why models make mistakes.*

</details>

---

## 2. Claude confidently suggests a library function that turns out not to exist. Why does this happen, and what should you do?

*Scenario · Medium*

- **A.** Ask the same question again until it agrees with itself
- **B.** The function was removed yesterday, so it's not Claude's fault
- **C.** It only happens with free accounts
- **D.** The model generates likely-looking text and can be wrong while sounding sure; check the docs and run the code

<details>
<summary>Show answer</summary>

**D.** The model generates likely-looking text and can be wrong while sounding sure; check the docs and run the code

Language models predict plausible text; they don't look things up unless given a tool to do so. Confidence is not evidence. The fix is verification: docs, types, tests and running the code.

*Objective: Explain how large language models work at a high level, including tokens, context windows and why models make mistakes.*

</details>

---

## 3. Which prompt is most likely to get a useful fix?

*Concept · Easy*

- **A.** "My Express `POST /loans` returns 500 when the book has no copies left. Expected: 409 with `{ error: 'No copies' }`. Here's the controller and service code, and the error log. Don't change the database schema."
- **B.** "fix my code"
- **C.** "Why doesn't my API work? It's broken."
- **D.** "Write a perfect library API with no bugs."

<details>
<summary>Show answer</summary>

**A.** "My Express `POST /loans` returns 500 when the book has no copies left. Expected: 409 with `{ error: 'No copies' }`. Here's the controller and service code, and the error log. Don't change the database schema."

Good prompts give the goal, the context (code and error), the expected result and the constraints. Claude can't see your screen; whatever you leave out, it has to guess.

*Objective: Write effective prompts: clear goals, context, examples, constraints and a requested output format.*

</details>

---

## 4. You ask Claude to help debug a crash. What should you include?

*Scenario · Easy*

- **A.** A screenshot of your whole desktop
- **B.** Just the last line of the error
- **C.** The full error message and stack trace, the code involved, and what you expected vs what happened
- **D.** Your `.env` file, so it has all the settings

<details>
<summary>Show answer</summary>

**C.** The full error message and stack trace, the code involved, and what you expected vs what happened

The stack trace shows where it broke, the code shows why, and expected vs actual shows what "fixed" means. Never paste secrets: describe them as placeholders instead.

*Objective: Use Claude to plan features, explain unfamiliar code, debug errors and write tests.*

</details>

---

## 5. What is a `CLAUDE.md` file for?

*Concept · Easy*

- **A.** Project instructions Claude Code reads at the start: how to run and test the app, conventions, and things to avoid
- **B.** A log of every prompt you've sent
- **C.** A licence file required to use Claude
- **D.** The file where Claude Code saves its answers

<details>
<summary>Show answer</summary>

**A.** Project instructions Claude Code reads at the start: how to run and test the app, conventions, and things to avoid

Think of it as onboarding notes for a new teammate: commands like `npm test`, the folder structure, code style, and rules such as "never edit migrations by hand". Keep it short and up to date.

*Objective: Use Claude Code in the terminal to read a codebase, make multi-file changes and run commands, guided by a CLAUDE.md file.*

</details>

---

## 6. Why ask Claude Code for a plan before letting it change files?

*Concept · Medium*

- **A.** It uses fewer files
- **B.** Claude Code can't edit files without a plan
- **C.** Plans make the code run faster
- **D.** You can catch a wrong approach before files change, when it's cheap to fix

<details>
<summary>Show answer</summary>

**D.** You can catch a wrong approach before files change, when it's cheap to fix

Reviewing a five-line plan is faster than untangling a 20-file diff built on a misunderstanding. Correct the plan, then let it build, then review the diff.

*Objective: Use Claude Code in the terminal to read a codebase, make multi-file changes and run commands, guided by a CLAUDE.md file.*

</details>

---

## 7. Claude wrote this search endpoint. What's the serious problem?

*Spot the bug · Hard*

```ts
const rows = await prisma.$queryRawUnsafe(
  `SELECT * FROM "Book" WHERE title = '${req.query.title}'`
);
```

- **A.** `SELECT *` is slower than naming columns
- **B.** SQL injection: user input goes straight into the SQL; use `prisma.book.findMany({ where: { title } })` or a parameterised query
- **C.** Prisma can't run raw SQL
- **D.** Table names can't be in double quotes

<details>
<summary>Show answer</summary>

**B.** SQL injection: user input goes straight into the SQL; use `prisma.book.findMany({ where: { title } })` or a parameterised query

A title like `' OR '1'='1` changes the meaning of the query, and worse inputs can delete data. AI-written code needs the same security review as anyone else's.

*Objective: Review AI-written code for bugs, security issues and maintainability before committing it.*

</details>

---

## 8. You ask Claude to write tests for your loan service. All 12 tests pass on the first run, but one checks that an overdue fine of `-5` is correct. What does that tell you?

*Scenario · Hard*

- **A.** The tests were written to match what the code does now, including its bug; check that each test describes the intended behaviour
- **B.** Everything is fine, because all tests pass
- **C.** Negative fines are normal
- **D.** Tests written by AI can't fail

<details>
<summary>Show answer</summary>

**A.** The tests were written to match what the code does now, including its bug; check that each test describes the intended behaviour

Tests generated from existing code can lock in its bugs. Decide what correct behaviour is first, from the requirements, and read every assertion before trusting a green test run.

*Objective: Review AI-written code for bugs, security issues and maintainability before committing it.*

</details>

---

## 9. You're debugging an issue with real customer records. What should you do before pasting data into an AI tool?

*Scenario · Medium*

- **A.** Paste it, but only in the evening
- **B.** Nothing; AI tools forget everything immediately
- **C.** Remove or replace personal data and secrets, and follow your employer's rules on which tools are allowed
- **D.** Paste only the passwords, since they're hashed

<details>
<summary>Show answer</summary>

**C.** Remove or replace personal data and secrets, and follow your employer's rules on which tools are allowed

Customer data and keys belong to your employer and their customers. Use made-up sample data where possible, and check which AI tools your company has approved.

*Objective: Discuss responsible use: privacy, licensing, over-reliance and what employers expect.*

</details>

---

## 10. In Build mode, which of these follows the course's AI policy?

*Scenario · Easy*

- **A.** Shipping a feature Claude wrote that you don't understand, because the tests pass
- **B.** Using Claude Code to build a feature, then reading the diff, testing it and being able to explain every change in review
- **C.** Committing the API key so Claude Code can find it
- **D.** Skipping the AI log because Build mode allows full use

<details>
<summary>Show answer</summary>

**B.** Using Claude Code to build a feature, then reading the diff, testing it and being able to explain every change in review

Build mode allows full use of Claude, but you're responsible for every line. Employers expect the same: AI speeds you up, and you still own the result.

*Objective: Discuss responsible use: privacy, licensing, over-reliance and what employers expect.*

</details>
