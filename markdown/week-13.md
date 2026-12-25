# Week 13 quiz: Databases with PostgreSQL & Prisma

> Self-check, 10 questions. Pick your answer, then open **Show answer**.
> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=13).

**This quiz checks that you can:**

- Explain relational databases and compare SQL and NoSQL (with MongoDB as the example).
- Write basic SQL queries: SELECT, INSERT, UPDATE, DELETE and JOIN.
- Define models and run migrations with Prisma.
- Model one-to-many and many-to-many relationships.
- Run CRUD operations, filtering, sorting and pagination through Prisma.

---

## 1. The library has members, books and loans that link a member to a book, and loan records must never point at a book that doesn't exist. Why does a relational database like PostgreSQL fit well?

*Scenario · Medium*

- **A.** It doesn't need a schema, so you can add any fields at any time
- **B.** It stores everything as one big JSON file
- **C.** Tables are linked with foreign keys, and the database enforces that the linked rows exist
- **D.** It is the only kind of database that works with Node.js

<details>
<summary>Show answer</summary>

**C.** Tables are linked with foreign keys, and the database enforces that the linked rows exist

Relational databases are built for connected data with rules. A document database like MongoDB is more flexible about shape, but leaves more of those rules to your code.

*Objective: Explain relational databases and compare SQL and NoSQL (with MongoDB as the example).*

</details>

---

## 2. Which query returns the titles of all poetry books, sorted A to Z?

*Concept · Easy*

- **A.** `SELECT * FROM books ORDER BY poetry;`
- **B.** `SELECT title FROM books WHERE genre = 'poetry' ORDER BY title;`
- **C.** `GET title FROM books WHERE genre = 'poetry';`
- **D.** `SELECT title FROM books SORT BY genre = 'poetry';`

<details>
<summary>Show answer</summary>

**B.** `SELECT title FROM books WHERE genre = 'poetry' ORDER BY title;`

`SELECT` picks the columns, `WHERE` filters the rows, and `ORDER BY` sorts them (ascending by default). Text values go in single quotes.

*Objective: Write basic SQL queries: SELECT, INSERT, UPDATE, DELETE and JOIN.*

</details>

---

## 3. You need a list of all members and their loans, including members who have never borrowed anything. Which join?

*Concept · Medium*

- **A.** No join; just `SELECT * FROM members`
- **B.** `members INNER JOIN loans ON loans.member_id = members.id`
- **C.** `loans INNER JOIN members ON members.id = loans.member_id`
- **D.** `members LEFT JOIN loans ON loans.member_id = members.id`

<details>
<summary>Show answer</summary>

**D.** `members LEFT JOIN loans ON loans.member_id = members.id`

An `INNER JOIN` keeps only rows that match on both sides, so members with no loans disappear. A `LEFT JOIN` keeps every row from the left table and fills the loan columns with `NULL`.

*Objective: Write basic SQL queries: SELECT, INSERT, UPDATE, DELETE and JOIN.*

</details>

---

## 4. You meant to mark book 12 as out of stock. What did this query actually do?

*Spot the bug · Easy*

```sql
UPDATE books SET copies = 0;
```

- **A.** Updated only the first book
- **B.** Nothing, because the query is incomplete
- **C.** Deleted all books
- **D.** Set `copies` to 0 for every book, because there's no `WHERE id = 12`

<details>
<summary>Show answer</summary>

**D.** Set `copies` to 0 for every book, because there's no `WHERE id = 12`

Without `WHERE`, `UPDATE` and `DELETE` affect every row. Write the `WHERE` first, and test it with a `SELECT` before running the change.

*Objective: Write basic SQL queries: SELECT, INSERT, UPDATE, DELETE and JOIN.*

</details>

---

## 5. A member has many loans; each loan belongs to one member. In the Prisma schema, where does the `memberId` foreign key field go?

*Concept · Medium*

- **A.** On `Loan`, with `member Member @relation(fields: [memberId], references: [id])`
- **B.** On `Member`, as `loanIds Int[]`
- **C.** On both models
- **D.** In a separate `MemberLoan` join table

<details>
<summary>Show answer</summary>

**A.** On `Loan`, with `member Member @relation(fields: [memberId], references: [id])`

In a one-to-many relationship, the foreign key lives on the "many" side. `Member` gets a `loans Loan[]` field, which is a relation, not a column.

*Objective: Model one-to-many and many-to-many relationships.*

</details>

---

## 6. A book can have several authors, and an author can write several books. How is that modelled?

*Scenario · Medium*

- **A.** A `bookId` column on `Author`
- **B.** An `authorId` column on `Book`
- **C.** A many-to-many relationship, stored with a join table between books and authors
- **D.** A comma-separated string of author names on `Book`

<details>
<summary>Show answer</summary>

**C.** A many-to-many relationship, stored with a join table between books and authors

One foreign key can only point at one row, so many-to-many needs a join table with one row per book–author pair. Prisma can create it for you (implicit), or you can define it yourself to add fields.

*Objective: Model one-to-many and many-to-many relationships.*

</details>

---

## 7. You added a `dueDate` field to `Loan` in `schema.prisma`. What do you run in development to update the database?

*Concept · Easy*

- **A.** `npx prisma migrate dev --name add-loan-due-date`
- **B.** `npm install prisma`
- **C.** `npx prisma studio`
- **D.** Nothing; Prisma changes the database automatically when you save

<details>
<summary>Show answer</summary>

**A.** `npx prisma migrate dev --name add-loan-due-date`

`migrate dev` creates a migration file with the SQL for your change, applies it, and regenerates the Prisma Client. Commit the migration so teammates and production get the same change.

*Objective: Define models and run migrations with Prisma.*

</details>

---

## 8. There is no book with id 999. What is `book`?

*Predict the output · Medium*

```ts
const book = await prisma.book.findUnique({
  where: { id: 999 },
});
```

- **A.** It throws an error
- **B.** `undefined`
- **C.** `{}`
- **D.** `null`

<details>
<summary>Show answer</summary>

**D.** `null`

`findUnique` returns `null` when nothing matches, so check for it and return a 404. (`findUniqueOrThrow` throws instead.)

*Objective: Run CRUD operations, filtering, sorting and pagination through Prisma.*

</details>

---

## 9. The API shows 10 books per page. For `GET /books?page=3`, what should `skip` and `take` be?

*Predict the output · Medium*

```ts
prisma.book.findMany({
  orderBy: { title: "asc" },
  skip: ???,
  take: ???,
});
```

- **A.** `skip: 30, take: 10`
- **B.** `skip: 20, take: 10`
- **C.** `skip: 3, take: 10`
- **D.** `skip: 10, take: 30`

<details>
<summary>Show answer</summary>

**B.** `skip: 20, take: 10`

Page 3 starts after two full pages: skip = (page − 1) × pageSize = 20, then take 10. Always sort when paginating, or rows can shift between pages.

*Objective: Run CRUD operations, filtering, sorting and pagination through Prisma.*

</details>

---

## 10. The overdue-loans endpoint returns loans with only a `bookId`, but the page needs each book's title. What's the fix?

*Spot the bug · Medium*

```ts
const loans = await prisma.loan.findMany({
  where: { dueDate: { lt: new Date() }, returnedAt: null },
});
```

- **A.** Add `include: { book: true }` to load each loan's book
- **B.** Run a second `findMany` for every loan in a loop
- **C.** Change `lt` to `gt`
- **D.** Add `select: { bookId: true }`

<details>
<summary>Show answer</summary>

**A.** Add `include: { book: true }` to load each loan's book

Prisma returns only the model's own fields unless you ask for relations with `include` (or `select`). One query with `include` is much faster than one extra query per loan.

*Objective: Run CRUD operations, filtering, sorting and pagination through Prisma.*

</details>
