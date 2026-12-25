// Quiz website. Plain JavaScript, no build step or libraries.
// All text from the data files is inserted with textContent, never innerHTML.

const LETTERS = ["A", "B", "C", "D"];
const TYPES = { concept: "Concept", "predict-the-output": "Predict the output", "spot-the-bug": "Spot the bug", scenario: "Scenario" };
const LEVELS = { easy: "Easy", medium: "Medium", hard: "Hard" };

const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, "0");

// Turns "Use `<nav>` here" into text and <code> nodes.
function rich(el, text) {
  el.replaceChildren();
  text.split("`").forEach((part, i) => {
    if (!part) return;
    if (i % 2) {
      const c = document.createElement("code");
      c.textContent = part;
      el.append(c);
    } else {
      el.append(part);
    }
  });
  return el;
}

async function getJSON(path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

// ---------- index page ----------

async function renderIndex() {
  try {
    const weeks = await getJSON("data/weeks.json");
    const list = $("weeks");
    for (const w of weeks) {
      const li = document.createElement("li");
      li.className = "week";
      const a = document.createElement("a");
      a.href = `quiz.html?week=${w.week}`;
      const num = Object.assign(document.createElement("span"), { className: "num", textContent: `Week ${w.week}` });
      const name = Object.assign(document.createElement("span"), { className: "name", textContent: w.title });
      const meta = Object.assign(document.createElement("span"), { className: "meta", textContent: `${w.count} questions` });
      const best = localBest(w.week);
      if (best !== null) meta.textContent += ` · best ${best}/${w.count}`;
      a.append(num, name, meta);
      li.append(a);
      list.append(li);
    }
  } catch {
    $("error").hidden = false;
  }
}

// Best score is kept only in this browser, as a small personal convenience.
function localBest(week) {
  try {
    const v = localStorage.getItem(`quiz-best-${week}`);
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}
function saveBest(week, score) {
  try {
    const prev = localBest(week);
    if (prev === null || score > prev) localStorage.setItem(`quiz-best-${week}`, String(score));
  } catch {}
}

// ---------- quiz page ----------

async function renderQuiz() {
  const week = Number(new URLSearchParams(location.search).get("week"));
  let quiz;
  try {
    if (!Number.isInteger(week) || week < 1 || week > 20) throw new Error("bad week");
    quiz = await getJSON(`data/week-${pad(week)}.json`);
  } catch {
    $("eyebrow").textContent = "Quiz not found";
    $("error").textContent = "There's no quiz for that week yet. Go back to the list of weeks.";
    $("error").hidden = false;
    return;
  }

  document.title = `Week ${quiz.week} quiz · Telesom Academy`;
  $("eyebrow").textContent = `Week ${quiz.week} quiz`;
  $("title").textContent = quiz.title;

  let index = 0;
  let answers = [];
  let locked = false;

  function show() {
    const q = quiz.questions[index];
    locked = false;
    $("result").hidden = true;
    $("question").hidden = false;
    $("feedback").hidden = true;
    $("bar").style.width = `${(index / quiz.questions.length) * 100}%`;
    $("count").textContent = `Question ${index + 1} of ${quiz.questions.length}`;
    $("type").textContent = TYPES[q.type] || q.type;
    $("level").textContent = LEVELS[q.difficulty] || q.difficulty;
    rich($("prompt"), q.question);

    const pre = $("code");
    pre.hidden = !q.code;
    pre.firstElementChild.textContent = q.code ? q.code.join("\n") : "";

    const box = $("options");
    box.replaceChildren();
    q.options.forEach((text, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      b.dataset.index = i;
      const letter = Object.assign(document.createElement("span"), { className: "letter", textContent: LETTERS[i] });
      const label = rich(document.createElement("span"), text);
      b.append(letter, label);
      b.addEventListener("click", () => choose(i));
      box.append(b);
    });
  }

  function choose(i) {
    if (locked) return;
    locked = true;
    const q = quiz.questions[index];
    const right = i === q.answer;
    answers[index] = i;

    for (const b of $("options").children) {
      const n = Number(b.dataset.index);
      b.disabled = true;
      if (n === q.answer) b.classList.add("correct");
      else if (n === i) b.classList.add("wrong");
    }
    $("verdict").textContent = right ? "Correct." : `Not quite. The answer is ${LETTERS[q.answer]}.`;
    $("verdict").className = `verdict ${right ? "ok" : "no"}`;
    rich($("explanation"), q.explanation);
    $("next").textContent = index === quiz.questions.length - 1 ? "See results" : "Next";
    $("feedback").hidden = false;
    $("next").focus();
  }

  function next() {
    if (!locked) return;
    if (index < quiz.questions.length - 1) {
      index++;
      show();
    } else {
      finish();
    }
  }

  function finish() {
    const total = quiz.questions.length;
    const score = quiz.questions.filter((q, i) => answers[i] === q.answer).length;
    saveBest(quiz.week, score);
    $("bar").style.width = "100%";
    $("question").hidden = true;
    $("result").hidden = false;
    $("score").textContent = `You got ${score} out of ${total}`;
    $("summary").textContent =
      score === total
        ? "Every one right. You're ready for next week."
        : score >= total * 0.7
          ? "Good work. Look over the ones below before Session 3."
          : "Worth a second look. Go through the ones below, then ask about them in Session 3.";

    const review = $("review");
    review.replaceChildren();
    const missed = quiz.questions.map((q, i) => ({ q, i })).filter(({ q, i }) => answers[i] !== q.answer);
    if (missed.length) {
      review.append(Object.assign(document.createElement("h3"), { textContent: "To review" }));
      const ul = document.createElement("ul");
      ul.className = "missed";
      for (const { q, i } of missed) {
        const li = document.createElement("li");
        const p = rich(document.createElement("p"), `${i + 1}. ${q.question}`);
        p.className = "missed-q";
        const a = rich(document.createElement("p"), `${LETTERS[q.answer]}. ${q.options[q.answer]}`);
        a.className = "missed-a";
        const o = Object.assign(document.createElement("p"), { className: "missed-o", textContent: `Objective: ${quiz.objectives[q.objective]}` });
        li.append(p, a, o);
        ul.append(li);
      }
      review.append(ul);
    }
    $("again").focus();
  }

  $("next").addEventListener("click", next);
  $("again").addEventListener("click", () => {
    index = 0;
    answers = [];
    show();
  });
  document.addEventListener("keydown", (e) => {
    if ($("question").hidden || e.metaKey || e.ctrlKey || e.altKey) return;
    const n = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
    if (!locked && n >= 0 && e.key.length === 1) choose(n);
    else if (locked && e.key === "Enter" && document.activeElement !== $("next")) next();
  });

  show();
}
