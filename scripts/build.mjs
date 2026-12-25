// Validates the quiz data, writes the Markdown copies and builds the website.
//
//   node scripts/build.mjs          validate + write markdown/
//   node scripts/build.mjs --check  validate + fail if markdown/ is out of date (used in CI)
//   node scripts/build.mjs --site   validate + build the website into dist/

import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = new Set(process.argv.slice(2));

const TYPES = { concept: "Concept", "predict-the-output": "Predict the output", "spot-the-bug": "Spot the bug", scenario: "Scenario" };
const LEVELS = { easy: "Easy", medium: "Medium", hard: "Hard" };
const LETTERS = ["A", "B", "C", "D"];

// ---------- load + validate ----------

const files = readdirSync(join(root, "data")).filter((f) => /^week-\d{2}\.json$/.test(f)).sort();
const errors = [];
const seenIds = new Set();

const weeks = files.map((file) => {
  const where = `data/${file}`;
  let quiz;
  try {
    quiz = JSON.parse(readFileSync(join(root, "data", file), "utf8"));
  } catch (e) {
    errors.push(`${where}: invalid JSON (${e.message})`);
    return null;
  }
  const expectedWeek = Number(file.slice(5, 7));
  if (quiz.week !== expectedWeek) errors.push(`${where}: "week" should be ${expectedWeek}`);
  if (!quiz.title) errors.push(`${where}: missing "title"`);
  if (!Array.isArray(quiz.objectives) || quiz.objectives.length === 0) errors.push(`${where}: missing "objectives"`);
  if (!Array.isArray(quiz.questions) || quiz.questions.length === 0) {
    errors.push(`${where}: missing "questions"`);
    return quiz;
  }
  quiz.questions.forEach((q, i) => {
    const at = `${where} question ${i + 1}${q.id ? ` (${q.id})` : ""}`;
    if (!q.id) errors.push(`${at}: missing "id"`);
    else if (seenIds.has(q.id)) errors.push(`${at}: duplicate id`);
    else seenIds.add(q.id);
    if (!TYPES[q.type]) errors.push(`${at}: "type" must be one of ${Object.keys(TYPES).join(", ")}`);
    if (!LEVELS[q.difficulty]) errors.push(`${at}: "difficulty" must be easy, medium or hard`);
    if (!q.question) errors.push(`${at}: missing "question"`);
    if (!q.explanation) errors.push(`${at}: missing "explanation"`);
    if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`${at}: needs exactly 4 "options"`);
    else if (new Set(q.options).size !== 4) errors.push(`${at}: options must all be different`);
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) errors.push(`${at}: "answer" must be 0, 1, 2 or 3`);
    if (!Number.isInteger(q.objective) || !quiz.objectives?.[q.objective]) errors.push(`${at}: "objective" must be an index into "objectives"`);
    if (q.code !== undefined && !(Array.isArray(q.code) && q.code.every((l) => typeof l === "string"))) errors.push(`${at}: "code" must be an array of lines`);
  });
  return quiz;
});

if (errors.length) {
  console.error(`Found ${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

// ---------- markdown ----------

const pad = (n) => String(n).padStart(2, "0");

function toMarkdown(quiz) {
  const out = [];
  out.push(`# Week ${quiz.week} quiz: ${quiz.title}`, "");
  out.push(`> Self-check, ${quiz.questions.length} questions. Pick your answer, then open **Show answer**.`);
  out.push(`> Prefer clicking? Take it on the [quiz website](https://telesom-academy.github.io/quizzes/quiz.html?week=${quiz.week}).`, "");
  out.push("**This quiz checks that you can:**", "");
  quiz.objectives.forEach((o) => out.push(`- ${o}`));
  out.push("");
  quiz.questions.forEach((q, i) => {
    out.push("---", "", `## ${i + 1}. ${q.question}`, "", `*${TYPES[q.type]} · ${LEVELS[q.difficulty]}*`, "");
    if (q.code) out.push("```" + (q.codeLang || ""), ...q.code, "```", "");
    q.options.forEach((o, j) => out.push(`- **${LETTERS[j]}.** ${o}`));
    out.push("", "<details>", "<summary>Show answer</summary>", "");
    out.push(`**${LETTERS[q.answer]}.** ${q.options[q.answer]}`, "", q.explanation, "");
    out.push(`*Objective: ${quiz.objectives[q.objective]}*`, "", "</details>", "");
  });
  return out.join("\n");
}

const markdown = Object.fromEntries(weeks.map((w) => [`week-${pad(w.week)}.md`, toMarkdown(w)]));

if (args.has("--check")) {
  const stale = Object.entries(markdown).filter(([name, text]) => {
    const p = join(root, "markdown", name);
    return !existsSync(p) || readFileSync(p, "utf8") !== text;
  });
  if (stale.length) {
    console.error(`markdown/ is out of date: ${stale.map(([n]) => n).join(", ")}\nRun "npm run build" and commit the result.`);
    process.exit(1);
  }
  console.log(`OK: ${weeks.length} quizzes, ${seenIds.size} questions, markdown up to date.`);
} else {
  mkdirSync(join(root, "markdown"), { recursive: true });
  for (const [name, text] of Object.entries(markdown)) writeFileSync(join(root, "markdown", name), text);
  console.log(`OK: ${weeks.length} quizzes, ${seenIds.size} questions. Wrote markdown/.`);
}

// ---------- website ----------

if (args.has("--site")) {
  const dist = join(root, "dist");
  rmSync(dist, { recursive: true, force: true });
  cpSync(join(root, "site"), dist, { recursive: true });
  mkdirSync(join(dist, "data"));
  for (const w of weeks) writeFileSync(join(dist, "data", `week-${pad(w.week)}.json`), JSON.stringify(w));
  const index = weeks.map((w) => ({ week: w.week, title: w.title, count: w.questions.length }));
  writeFileSync(join(dist, "data", "weeks.json"), JSON.stringify(index));
  console.log("Built website into dist/.");
}
