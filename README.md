# Weekly quizzes

Self-check quizzes for the Telesom Academy Full-Stack Bootcamp: one per week, 10 questions each, tied to that week's learning objectives.

**Take a quiz:** https://telesom-academy.github.io/quizzes/

Quizzes follow the curriculum: one in Session 3 of each teaching week. Project weeks (6, 10, 15, 17) and weeks 18–20 have demos instead.

Nothing is graded. Students take the quiz at the end of the week, read the explanation for every question, and bring what they got wrong to Session 3. The instructor can ask for scores by show of hands to see which topics need another pass.

| Week | Topic | Website | Markdown |
| --- | --- | --- | --- |
| 1 | Dev environment, terminal, Git & GitHub | — | [git-quiz](https://github.com/Telesom-Academy/git-quiz) |
| 2 | How the web works, HTML & accessibility | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=2) | [week-02.md](markdown/week-02.md) |
| 3 | CSS, Flexbox, Grid & responsive design | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=3) | [week-03.md](markdown/week-03.md) |
| 4 | JavaScript fundamentals I | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=4) | [week-04.md](markdown/week-04.md) |
| 5 | JavaScript fundamentals II | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=5) | [week-05.md](markdown/week-05.md) |
| 7 | Modern JavaScript, async JavaScript & APIs | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=7) | [week-07.md](markdown/week-07.md) |
| 8 | React fundamentals | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=8) | [week-08.md](markdown/week-08.md) |
| 9 | State, forms, effects & routing | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=9) | [week-09.md](markdown/week-09.md) |
| 11 | Node.js, npm, Express & REST | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=11) | [week-11.md](markdown/week-11.md) |
| 12 | Middleware, MVC, validation & error handling | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=12) | [week-12.md](markdown/week-12.md) |
| 13 | Databases with PostgreSQL & Prisma | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=13) | [week-13.md](markdown/week-13.md) |
| 14 | Authentication, authorisation & security | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=14) | [week-14.md](markdown/week-14.md) |
| 16 | Building with Claude and Claude Code | [Take it](https://telesom-academy.github.io/quizzes/quiz.html?week=16) | [week-16.md](markdown/week-16.md) |

## How it's built

Each quiz is written once, as a data file in `data/`. Everything else is generated from it.

```
data/week-02.json      ← the questions (edit these)
markdown/week-02.md    ← generated copy, readable on GitHub
site/                  ← the quiz website (HTML, CSS, JavaScript, no libraries)
scripts/build.mjs      ← validates the data, writes markdown/, builds the site into dist/
```

On every push to `main`, the GitHub Action checks the data and publishes the website to GitHub Pages. Pull requests are checked but not published.

## Question types

Each quiz mixes four types, so it tests skill and not just memory:

| Type | Roughly per quiz | Example |
| --- | --- | --- |
| `concept` | 3–4 | "Which element should wrap the main menu links?" |
| `predict-the-output` | 3–4 | A short snippet: "What does this log?" |
| `spot-the-bug` | 2 | "This logs `undefined` instead of `8`. Why?" |
| `scenario` | 1–2 | "The page looks like a shrunken desktop site on a phone. What's missing?" |

## Adding or editing a question

1. Edit the week's file in `data/`. A question looks like this:

   ```json
   {
     "id": "w05-q04",
     "objective": 2,
     "type": "predict-the-output",
     "difficulty": "easy",
     "question": "What does this log?",
     "code": ["const items = [\"rice\", \"tea\"];", "items.push(\"milk\");", "console.log(items.length);"],
     "codeLang": "js",
     "options": ["`2`", "`3`", "It throws, because `items` is a `const`", "`undefined`"],
     "answer": 1,
     "explanation": "`const` stops you from reassigning the variable, but the array itself can still be changed."
   }
   ```

   - `objective` is the position (starting at 0) of the learning objective in that file's `objectives` list.
   - `answer` is the position (0–3) of the correct option.
   - `code` is optional, one string per line.
   - Wrap code in backticks inside any text, like `` `<nav>` ``.

2. Run `npm run build`. It checks every question (4 different options, a valid answer, a known type, and so on) and regenerates `markdown/`.
3. Commit both the data file and the regenerated Markdown, and open a pull request.

Guidelines:

- Spread correct answers across A–D. Students notice when it's always B.
- Every wrong option should be a mistake a real student would make.
- Run any code in a question before committing, and check the answer matches.
- In the explanation, refer to options by their content, not by letter or position.

## Running the website locally

```bash
npm run dev
```

This builds the site into `dist/` and serves it at http://localhost:3000. No `npm install` needed.

## First-time setup on GitHub

Turn on Pages once: **Settings → Pages → Source: GitHub Actions**. Or from the terminal:

```bash
gh api -X POST repos/Telesom-Academy/quizzes/pages -f build_type=workflow
```

After the next push to `main`, the site is live at https://telesom-academy.github.io/quizzes/.
