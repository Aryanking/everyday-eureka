/* Everyday Eureka, Milestone 2 prototype. All content and rules live in CONTENT.
   Pure logic (scoring, recommendation) is below CONTENT and is exported for tests. */

const CONTENT = {
  version: "sets-A-B-C v10",
  rules: {
    // true: a hint OR opening the review during an attempt makes it With help (recommended rule).
    // false: only hints do (the Milestone 1 wording).
    supportCountsAsGuided: true
  },
  goal: {
    title: "Classify software requirements and explain your choices.",
    course: "SFWRTECH 3RQ3",
    lead: "Tell three kinds of requirement apart, and say why.",
    fits: "This learning goal asks you to tell three kinds of requirement apart. Across the two quizzes you classify all three. The comparison below prepares you for a quiz. The result names any answer that was incorrect. The review it recommends addresses that gap.",
    scopeLine: { includes: "classifying each requirement and choosing a reason", excludes: "implementing the software" },
    scopeDetail: "Includes: classifying each requirement and choosing a supporting reason. Optional: writing your own requirements. Does not include: implementing the software."
  },
  source: "Source: SFWRTECH 3RQ3 Week 1, Functional vs. Non-functional Requirements, slides 6, 7, 13; Week 2, Usability Requirements, slides 9, 12, 15, 24.",
  concepts: {
    functional: { label: "Functional", def: "Names what the system is supposed to do: a specific behaviour or capability. (Week 1, slide 6)", parent: null, defaultCompare: "FvP" },
    performance: { label: "Non-functional: system performance", def: "Constrains how the system performs: throughput, response time, processing time. (Week 1, slide 13)", parent: "nonfunctional", defaultCompare: "PvU" },
    usability: { label: "Non-functional: usability", def: "Measures what people achieve with the system: task time, attempts, success, satisfaction. (Week 2, slides 9, 12, 24)", parent: "nonfunctional", defaultCompare: "PvU" }
  },
  categories: ["functional", "performance", "usability"],
  compares: {
    FvP: { name: "Functional or system performance?", left: { text: "The system shall generate a PDF receipt after a sale.", cat: "functional", src: "Week 1, slide 6" }, right: { text: "Processing 1,000 computations shall take under one second.", cat: "performance", src: "Week 1, slide 7, adapted" }, distinction: "The first specifies a capability the system must provide. The second specifies a processing-time constraint on a capability." },
    PvU: { name: "System performance or usability?", left: { text: "Pages shall load within one second for 95% of requests.", cat: "performance", src: "Week 1, slide 13" }, right: { text: "Users shall complete checkout in under two minutes on average.", cat: "usability", src: "Week 2, slide 15" }, distinction: "Your course uses the word “performance” for both. The first constrains the system's response. The second measures a person's task time, so it is usability." },
    FvU: { name: "Functional or usability?", left: { text: "The system shall let students export their timetable as a PDF.", cat: "functional", src: "Week 1, slide 6, adapted" }, right: { text: "Four of five students reset their password without asking for help.", cat: "usability", src: "Week 2, slide 24" }, distinction: "The first specifies a capability. The second measures whether people succeed at a task." }
  },
  hint: "Ask yourself: does this requirement name something the system does, limit how the system performs, or measure what people achieve? Then check the conditions: who, how many, how fast. (Week 1, slides 6 and 7.)",
  // Each reason: { text, correct?, review } where review is a compare key or "own".
  // "cond" holds the requirement words underlined by an own-definition review.
  sets: {
    A: { label: "1", examples: [
      { id: "e1", text: "The application shall let students cancel a booked study session.", key: "functional", cond: ["cancel a booked study session"],
        reasons: [
          { text: "It measures how many students go on to cancel a session.", review: "FvU" },
          { text: "It limits how long the system may take to cancel a booking.", review: "FvP" },
          { text: "It names an action the system must make available to students.", correct: true } ] },
      { id: "e2", text: "At least 80% of first-time students shall find and book a study session within two minutes without assistance.", key: "usability", cond: ["At least 80%", "first-time", "within two minutes", "without assistance"],
        reasons: [
          { text: "It measures how long the system takes to process a booking request.", review: "PvU" },
          { text: "It measures how many first-time users book within a time limit, unaided.", correct: true },
          { text: "It measures how many students eventually book a session, with help if needed.", review: "own",
            explain: "{who} reason allows help and drops the time limit. The requirement asks for at least 80% of first-time students to finish within two minutes without assistance." } ] } ] },
    B: { label: "2", examples: [
      { id: "e1", text: "The system shall process at least 500 booking requests per minute.", key: "performance", cond: ["at least 500", "per minute"],
        reasons: [
          { text: "It limits how many bookings a student may make per minute.", review: "PvU" },
          { text: "It sets a throughput rate the system must meet.", correct: true },
          { text: "It requires each booking to be processed within one minute.", review: "own",
            explain: "{who} reason puts a time limit on each booking. The requirement sets a rate, at least 500 requests per minute, and says nothing about any single booking." } ] },
      { id: "e2", text: "On average, students shall need fewer than two attempts to complete sign-up.", key: "usability", cond: ["On average", "fewer than two attempts"],
        reasons: [
          { text: "It measures how many times the server retries a failed sign-up.", review: "PvU" },
          { text: "It requires every student to succeed on the first attempt.", review: "own",
            explain: "{who} reason requires every student to succeed first time. The requirement sets an average of fewer than two attempts, which allows some students more than one." },
          { text: "It measures the attempts users need to complete sign-up successfully.", correct: true } ] } ] },
    C: { label: "prepared", examples: [
      { id: "e1", text: "Search results shall appear within two seconds for 95% of searches.", key: "performance", cond: ["within two seconds", "95%"],
        reasons: [
          { text: "It limits how long a person may spend searching.", review: "PvU" },
          { text: "It limits the system's response time for most searches.", correct: true },
          { text: "It requires every search to return within two seconds.", review: "own",
            explain: "{who} reason requires every search to meet the limit. The requirement asks for it in 95% of searches." } ] },
      { id: "e2", text: "The application shall let students rate a completed study session.", key: "functional", cond: ["rate a completed study session"],
        reasons: [
          { text: "It names a capability the system must offer to its students.", correct: true },
          { text: "It measures how satisfied students are with sessions.", review: "FvU" },
          { text: "It requires ratings to be submitted within a time limit.", review: "FvP" } ] } ] }
  },
  practiceOrder: ["A", "B"],
  prepared: {
    set: "C",
    answers: { e1: { cat: "functional", reason: 1 }, e2: { cat: "functional", reason: 0 } },
    hints: { e1: false, e2: false },
    reviewed: false,
    whatThisShows: "For Requirement 1, your reason was correct. The type should be system performance because the requirement limits response time. You chose Functional. A functional requirement names something the system does. A limit on response time is system performance (Week 1, slides 6 and 13).",
    recommendationWhy: "It addresses the type for Requirement 1, which was incorrect."
  }
};

/* ---------- pure logic ---------- */

function pairKey(a, b) {
  const s = [a, b].sort().join("+");
  if (s === "functional+performance") return "FvP";
  if (s === "performance+usability") return "PvU";
  if (s === "functional+usability") return "FvU";
  return null;
}

function score(setKey, answers, hints, reviewed, content) {
  content = content || CONTENT;
  const set = content.sets[setKey];
  const criteria = [];
  set.examples.forEach((ex, i) => {
    const n = i + 1;
    const a = answers[ex.id] || {};
    const catMet = a.cat === ex.key;
    criteria.push({
      id: ex.id + ":cat", kind: "type", example: n, exId: ex.id, set: setKey,
      label: "Requirement " + n + " type",
      yourAnswer: a.cat ? content.concepts[a.cat].label : "(no answer)",
      correct: content.concepts[ex.key].label, correctKey: ex.key,
      met: catMet,
      review: catMet ? null : pairKey(a.cat, ex.key)
    });
    const r = ex.reasons[a.reason];
    const reasonMet = !!(r && r.correct);
    criteria.push({
      id: ex.id + ":reason", kind: "reason", example: n, exId: ex.id, set: setKey,
      label: "Requirement " + n + " reason",
      yourAnswer: r ? r.text : "(no answer)",
      correct: ex.reasons.find(x => x.correct).text, correctKey: ex.key,
      met: reasonMet,
      review: reasonMet ? null : (r ? r.review : "own"),
      distractor: r && !r.correct ? r.text : null,
      reasonIdx: r ? a.reason : null
    });
  });
  const metCount = criteria.filter(c => c.met).length;
  const anyHint = Object.values(hints || {}).some(Boolean);
  const support = anyHint || (content.rules.supportCountsAsGuided && !!reviewed);
  let status;
  if (support) status = "With help";
  else if (metCount === 4) status = "Without help";
  else status = "Review needed";
  // priority: type errors first, then example order
  const unmet = criteria.filter(c => !c.met).sort((x, y) =>
    (x.kind === y.kind ? x.example - y.example : (x.kind === "type" ? -1 : 1)));
  return { setKey, criteria, metCount, anyHint, reviewed: !!reviewed, support, status, unmet };
}

// Where a review target leads. Every target names the criterion it came from (crit), its set and example.
// {compare: key, concept} opens a comparison; {own: conceptKey} opens a definition with the requirement's conditions underlined.
function reviewTarget(c) {
  if (!c || c.met) return null;
  const base = { crit: c.id, set: c.set, exId: c.exId };
  if (c.kind === "reason" && c.reasonIdx !== null && c.reasonIdx !== undefined) base.reasonIdx = c.reasonIdx;
  if (c.review === "own" || c.review === null) return Object.assign({ own: c.correctKey }, base);
  return Object.assign({ compare: c.review, concept: c.correctKey }, base);
}

// Requirement with its condition words underlined (HTML, escaped)
function markConditions(ex) {
  let html = esc(ex.text);
  (ex.cond || []).forEach(c => { html = html.replace(esc(c), "<u>" + esc(c) + "</u>"); });
  return html;
}

// Banner text for the map after a review: built from the criterion the review came from
function bannerText(f, set) {
  const ex = set.examples.find(e => e.id === f.exId);
  const evidence = f.kind === "type"
    ? `You chose ${f.yourAnswer}. The requirement is ${f.correct}.`
    : `Your reason said ${q(f.distractor)} The requirement says ${q(ex.text)}`;
  return `${f.label} is incorrect. ${evidence}`;
}

// One sentence saying what help a quiz used. Covers: none, one hint, both hints, review, hints and review.
function supportSentence(hints, reviewed) {
  const used = Object.keys(hints || {}).filter(k => hints[k]).map(k => k.slice(1));
  const h = used.length === 0 ? "" : (used.length === 1 ? "a hint on Requirement " + used[0] : "hints on Requirements " + used.join(" and "));
  if (!h && !reviewed) return "You answered without a hint and without opening the review.";
  const what = h && reviewed ? "used " + h + " and opened the review" : (h ? "used " + h : "opened the review during this quiz");
  return "You " + what + ", so this result is marked With help.";
}

function headline(res) {
  const words = ["Zero", "One", "Two", "Three", "Four"];
  if (res.metCount === 4) return "All four answers are correct.";
  const f = res.unmet[0];
  return words[res.metCount] + " of four answers " + (res.metCount === 1 ? "is" : "are") + " correct. Review the " + f.kind + " for Requirement " + f.example + ".";
}

function recommendation(res, unusedSetExists, content) {
  content = content || CONTENT;
  if (res.unmet.length) {
    const first = res.unmet[0];
    const target = reviewTarget(first);
    const others = res.unmet.slice(1);
    return { kind: "review", target, first, others,
      text: reviewSentence(target, content) + " It addresses the " + first.kind + " for Requirement " + first.example + ", which was incorrect.",
      note: res.unmet.length > 1 ? "Start with the type." : null };
  }
  if (!res.support) return { kind: "none", text: null };
  if (unusedSetExists) return { kind: "retry", text: "Quiz again without hints or opening the review to show this without help." };
  // all met, support used, nothing left
  const hinted = res.criteria.filter(c => c.kind === "type").map(c => c.exId).filter(id => res.hintsById && res.hintsById[id]);
  if (!hinted.length) {
    // support was the review, not a hint: no example is singled out, so no review is implied
    return { kind: "exhausted", target: null, first: null, others: [],
      text: "No new quizzes are left. All four answers were correct with the review open. Review any concept on the concept map, or stop here." };
  }
  const exId = hinted[0];
  const c0 = res.criteria.find(c => c.exId === exId);
  return { kind: "review", target: { own: c0.correctKey, crit: c0.id, set: c0.set, exId }, first: null, others: [],
    text: "No new quizzes are left. Review " + content.concepts[c0.correctKey].label + " (definition)." };
}

// A review target as the end of a sentence. Comparison names end in "?", so they are quoted and carry no period.
function reviewSentence(t, content) {
  content = content || CONTENT;
  if (!t) return "";
  if (t.compare) return 'Review the comparison "' + content.compares[t.compare].name + '"';
  return "Review " + content.concepts[t.own].label + " (definition).";
}

// Quote a requirement or reason. Each already ends in a period, so no second period follows the closing quote.
function q(text) { return '"' + text + (/[.?!]$/.test(text) ? '"' : '."'); }

function targetName(t, content) {
  content = content || CONTENT;
  if (!t) return "";
  if (t.compare) return content.compares[t.compare].name;
  return content.concepts[t.own].label + " (definition)";
}

/* ---------- state and persistence ---------- */

const KEY = "everyday-eureka-m3";
const defaultState = () => ({
  screen: "goals",          // goals | map | check | result | prepared | preparedMap
  attempt: null,            // { set, answers, hints, reviewed, submitted, result }
  usedSets: [],
  goalB: false,          // true after the second learning goal is added on the designed path
  attempts: [],             // every submitted attempt this session, in order
  last: null,               // last submitted attempt
  selected: "functional",
  openCompare: "FvP",
  panelOpen: false,         // review on the map stays closed until a concept or comparison is chosen
  reviewOpen: false,        // during an in-progress attempt, the review collapsed until requested
  returned: null,           // banner data after Review from a result: { text }
  reviewFocus: null,        // { set, exId } when an own-definition review shows the requirement with conditions underlined
  preparedReview: null      // { target, selected, openCompare, focus } chosen on the prepared result; display only
});
let state = load();

function load() {
  try { const s = sessionStorage.getItem(KEY); if (s) { const st = Object.assign(defaultState(), JSON.parse(s));
    if (st.last && st.attempts.length) st.last = st.attempts[st.attempts.length - 1];
    if (goalAccepted()) st.goalB = true;
    return st; } } catch (e) {}
  const d = defaultState(); if (goalAccepted()) d.goalB = true; return d;
}
function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); sessionStorage.setItem("ee-summary", JSON.stringify(goalSummary())); } catch (e) {} }
// What the designed Project screen shows for this learning goal: the same status and gap the app shows
function goalSummary() {
  const mine = state.last && state.last.result, r = mine || preparedAttempt().result, first = (r.unmet && r.unmet[0]) || r.criteria.find(c => !c.met);
  const status = inProgress() ? (isGuided() ? "Guided questions in progress" : "Quiz in progress")
    : `${goalComplete() ? "Complete · " : ""}Last ${mine && state.last.guided ? "guided round" : "quiz"}: ${r.metCount} of 4 correct${r.support ? " · With help" : ""}`;
  return { status, gap: first ? targetName(reviewTarget(first)) : "", two: !!state.goalB };
}
function reset() { state = defaultState(); save(); }

// The Project screen has two states; the app links to the one that matches what My projects shows.
function goalAccepted() { try { return sessionStorage.getItem("ee-goalb") === "1"; } catch (e) { return false; } }   // set on the Suggested learning goal page
function fileAdded() { try { return sessionStorage.getItem("ee-file") === "1"; } catch (e) { return false; } }   // set on the Add files page
function projectHref() { return state.goalB ? "project.html#after" : "project.html"; }
// A round is a guided round (a hint and the explanation with every question) or a quiz (feedback at the end).
// The suggestion follows the state of the learning goal; the student can always pick the other one.
function suggestLevel() {
  const r = (state.last && state.last.result) || preparedAttempt().result;
  if (r.metCount < 4) return { level: "guided", why: `Guided questions are suggested because you got one or more answers wrong on your last ${r.guided ? "guided round" : "quiz"}.` };
  if (goalComplete()) return { level: "none", why: "This learning goal is complete. You can quiz again at any time." };
  if (r.support) return { level: "quiz", why: "All four answers were correct with help. The quiz is suggested, to show this without help." };
  return { level: "quiz", why: "One of two quizzes is correct without help. Take the other quiz to complete this learning goal." };
}
const isGuided = () => !!(state.attempt && state.attempt.guided);
// "Start quiz" until a quiz has been submitted, then "Quiz again"
function guidedLabel() { return (state.attempts.some(x => x.guided) || (state.last && state.last.guided)) ? "Guided questions again" : "Start guided questions"; }
function quizLabel() { return (state.attempts.some(x => !x.guided) || (state.last && !state.last.guided)) ? "Quiz again" : "Start quiz"; }
// What a guided question shows after "Check answer": right or wrong, and why
function guidedFeedback(e, part, ans) {
  if (part === "cat") {
    const ok = ans.cat === e.key, c = CONTENT.concepts[e.key];
    return { ok, text: (ok ? "" : `You chose ${CONTENT.concepts[ans.cat].label}. `) + `This requirement is ${c.label}. ${({ functional: "A functional requirement", performance: "A system performance requirement", usability: "A usability requirement" })[e.key]} ${c.def.charAt(0).toLowerCase() + c.def.slice(1)}` };
  }
  const rs = e.reasons[ans.reason], ok = !!rs.correct, right = e.reasons.find(x => x.correct).text;
  if (ok) return { ok, text: "This reason matches what the requirement says." };
  return { ok, text: (rs.explain ? rs.explain.replace("{who}", "Your") + " " : "") + `The reason that matches is: ${q(right)}` };
}
function unusedSets() { return CONTENT.practiceOrder.filter(k => !state.usedSets.includes(k)); }
// A quiz can always be taken again: one not yet taken comes first, then one not yet passed without help, then the one taken least recently.
function passedSets() {
  const all = state.attempts.slice(); if (state.last && !all.includes(state.last)) all.push(state.last);
  return CONTENT.practiceOrder.filter(k => all.some(x => x.set === k && !x.guided && x.result && x.result.metCount === 4 && !x.result.support));
}
// Quiz 1 asks about functional and usability, quiz 2 about system performance and usability,
// so all three types are covered only when both quizzes have been passed without help. This is read from the whole history.
function goalComplete() { return passedSets().length === CONTENT.practiceOrder.length; }
function nextSet() {
  const u = unusedSets(); if (u.length) return u[0];
  const lastSet = state.last && state.last.set, passed = passedSets();
  const need = CONTENT.practiceOrder.filter(k => !passed.includes(k));
  if (need.length) return need.find(k => k !== lastSet) || need[0];
  return CONTENT.practiceOrder.find(k => k !== lastSet) || CONTENT.practiceOrder[0];
}
function inProgress() { return state.attempt && !state.attempt.submitted; }

/* ---------- rendering ---------- */

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// focusId: the element an action concerns (the review, a concept heading, the banner). Without one, the page title.
function render(focusId) {
  if (typeof document === "undefined") return;
  const app = document.getElementById("app");
  const views = { goals: viewGoals, start: viewGoals, map: viewMap, check: viewCheck, result: viewResult, prepared: viewPrepared, preparedMap: viewPreparedMap, history: viewHistory };
  app.innerHTML = (views[state.screen] || viewGoals)();
  const titles = { goals: "My projects", start: "My projects", map: "Requirement types", check: isGuided() ? "Guided questions" : "Quiz", result: "Result", prepared: "Result", preparedMap: "Review", history: "Results history" };
  document.title = (titles[state.screen] || "My projects") + " · Everyday Eureka";
  let el = focusId ? document.getElementById(focusId) : null;
  if (!el) el = app.querySelector("h1");
  if (el) { el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); if (focusId) el.scrollIntoView({ block: "start" }); }
  if (state.screen === "preparedMap" && inProgress()) state.attempt.reviewed = true;
  const navp = document.querySelector("header nav a.navproj"); if (navp) navp.setAttribute("href", projectHref());
  const navb = document.getElementById("nav-goalb"); if (navb) navb.hidden = !state.goalB;
  document.querySelectorAll("header nav a[data-nav]").forEach(a => { const on = (a.dataset.nav === "goals") === (state.screen === "goals" || state.screen === "start"); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
  try { if (!history.state || history.state.screen !== state.screen) history[history.state ? "pushState" : "replaceState"]({ screen: state.screen }, ""); } catch (e) {}
  save();
  if (typeof window !== "undefined" && window.EEGraph) window.EEGraph.mount();
}

const chip = (met) => `<span class="chip ${met ? "ok" : "gap"}"><span aria-hidden="true">${met ? "✓" : "!"}</span> ${met ? "Correct" : "Incorrect"}</span>`;
const statusClass = (s) => s === "Without help" ? "ok" : (s === "With help" ? "guided" : "gap");

// The four criteria as a bar: one segment each, in the order they are listed
function scoreBar(r, lead) {
  return `<div class="score" role="img" aria-label="${lead ? lead + ": " : ""}${r.metCount} of 4 correct">
    <div class="segs">${r.criteria.map(c => `<span class="seg ${c.met ? "ok" : "gap"}" title="${esc(c.label)}: ${c.met ? "correct" : "incorrect"}"></span>`).join("")}</div>
    <p class="score-text">${lead ? esc(lead) + ": " : ""}<strong>${r.metCount} of 4</strong> correct</p></div>`;
}

// personal: false on the prepared (Task 1) screens, where the steps carry no personal state
function shell(stage, personal, wide) {
  return `<section class="stage ${wide ? "wide" : ""}">${stage}</section>`;
}

// Where you are in the app: Goals > course > this goal > this screen
const crumb = (here, noSteps) => `<nav class="crumb" aria-label="Where you are"><a href="#" data-nav="goals">My projects</a><span aria-hidden="true">›</span><a href="${projectHref()}">${esc(CONTENT.goal.course)}</a><span aria-hidden="true">›</span><a href="#" data-nav="map">Requirement types</a>${here ? `<span aria-hidden="true">›</span><strong>${here}</strong>` : ""}</nav>${noSteps ? "" : steps(here === "Quiz" ? 1 : (here === "Result" ? 2 : (state.returned ? 3 : (inProgress() ? 1 : 0))))}`;
const courseTag = "";
// No numbered bar: the breadcrumb says where you are, and the main button on each screen says what comes next.
const steps = () => "";

// The app's own home: the student's goals. Only the first is live in this prototype.
function viewGoals() {
  const mine = state.last && state.last.result;
  const r = mine || preparedAttempt().result;       // before the first quiz of this session, the goal shows its earlier result
  const st = goalSummary().status;
  const segs = `<span class="segs" aria-hidden="true">${r.criteria.map(c => `<span class="seg ${c.met ? "ok" : "gap"}"></span>`).join("")}</span>`;
  const notStarted = '<span class="statechip">Not started</span>';
  // One equal row per learning goal. The whole row is the control; a row that does not open yet has no arrow.
  const row = (name, sentence, stat, attrs) => `<${attrs ? "a href=\"#\" " + attrs : "div"} class="grow2${attrs ? "" : " off"}"><span class="nm">${esc(name)}</span><span class="st">${esc(sentence)}</span><span class="stat">${stat}</span>${attrs ? '<span class="chev" aria-hidden="true">›</span>' : ""}</${attrs ? "a" : "div"}>`;
  const tile = (name, meta, rows, href) => `<div class="goal"><div class="proj"><strong>${href ? `<a class="projlink" href="${href}">${name}</a>` : name}</strong><span>${meta}</span></div><div class="lgl">Learning goals</div>${rows}</div>`;
  const two = !!state.goalB;
  return shell(`
  <div class="apphead"><h1 class="apptitle">My projects</h1><a class="newproj" href="new.html">+ New project</a></div>
  <div class="goals">
    ${tile("SFWRTECH 3RQ3", `${fileAdded() ? 3 : 2} files · ${two ? "2 learning goals" : "1 learning goal"}`,
      row("Requirement types", CONTENT.goal.title, `${segs}<span>${st}</span>`, 'data-act="map"')
      + (two ? row("Usability requirement", "Write a usability requirement that can be measured.", notStarted) : ""), projectHref())}
    ${tile("SFWRTECH 4MA3", "6 files · 1 learning goal", row("Vectors", "Explain what a dot product computes.", notStarted))}
    ${tile("SFWRTECH 4NN3", "3 files · 1 learning goal", row("Training a network", "Describe how a network learns from its errors.", notStarted))}
  </div>`, true, true);
}

function viewStart() {
  const ip = inProgress();
  return shell(`
  <p class="eyebrow center">Usability test · start page</p>
  <h1 class="center">Choose your task</h1>
  <p class="sub center">This page belongs to the test, not to the app. Read the scenario you were given, then choose its task.</p>
  <div class="tasks">
    <button class="task" data-act="prepared"><span class="task-n">1</span><span class="task-t">Task 1: read a result</span><span class="task-d">Another student's result</span></button>
    <button class="task" data-act="map"><span class="task-n">2</span><span class="task-t">Task 2: take a quiz</span><span class="task-d">${ip ? "Your quiz is in progress" : "Your own quiz"}</span></button>
  </div>
  <p class="small status center facilitator">Facilitator only: <button class="link" data-act="reset">Reset for a new participant</button></p>`, true);
}

function lastResultTable() {
  const r = state.last.result;
  return `<table class="results"><thead><tr><th>Answer</th><th>Status</th><th>Review</th></tr></thead><tbody>
  ${r.criteria.map(c => `<tr class="${c.met ? "" : "row-gap"}"><td>${esc(c.label)}</td><td class="${c.met ? "met" : "notmet"}">${chip(c.met)}</td>
   <td>${c.met ? "" : `<button class="link" data-act="review" data-target='${esc(JSON.stringify(reviewTarget(c)))}'>${esc(targetName(reviewTarget(c)))}</button>`}</td></tr>`).join("")}
  </tbody></table>`;
}

function criteriaBlock() {
  const intro = `<p>Two requirements. For each, choose the type and a supporting reason.</p>
    <p class="small status">Four answers: the type and the reason for each requirement.</p>`;
  const last = state.last;
  if (!last) return intro;
  const lastLabel = last.guided ? "your last guided round" : `quiz ${CONTENT.sets[last.set].label} of ${CONTENT.practiceOrder.length}`;
  const helpLine = x => x.guided ? "A hint and the explanation came with each question." : `Hints used: ${hintsText(x.hints)}. Review opened: ${x.result.reviewed ? "yes" : "no"}.`;
  if (inProgress()) {
    // the current attempt comes first; the previous set's result is kept apart and named
    const r = last.result;
    return `${intro}
    <details class="prev"><summary>Previous result: ${lastLabel}, ${r.metCount} of 4 correct</summary>${lastResultTable()}
      <p class="status small">${helpLine(last)} ${esc(r.status)}.</p></details>`;
  }
  return `<p class="small status">Result of ${lastLabel}.</p>${scoreBar(last.result)}${lastResultTable()}`;
}

function statusLine() {
  if (inProgress()) {
    const a = state.attempt, n = Object.values(a.answers).reduce((k, x) => k + (x.cat ? 1 : 0) + (x.reason !== undefined ? 1 : 0), 0);
    if (a.guided) return `In progress: ${n} of 4 questions answered. Guided questions: a hint and the explanation come with each question.`;
    return `In progress: ${n} of 4 questions answered. Hints used: ${hintsText(a.hints)}. Review opened during this quiz: ${a.reviewed ? "yes" : "no"}.`;
  }
  if (state.last) {
    const r = state.last.result;
    if (state.last.guided) return `Last guided round: ${r.metCount} of 4 correct. A hint and the explanation came with each question. <strong>${esc(r.status)}</strong>. This result is about these two requirements only.`;
    return `Last quiz: ${r.metCount} of 4 correct. Hints used: ${hintsText(state.last.hints)}. Review opened: ${r.reviewed ? "yes" : "no"}. <strong>${esc(r.status)}</strong>. This result is about these two requirements only.`;
  }
  const p = preparedAttempt().result; return `Last quiz: ${p.metCount} of 4 correct. Hints used: none.`;
}

function focusBlock(focus, who) {
  if (!focus) return "";
  const set = CONTENT.sets[focus.set]; if (!set) return "";
  const ex = set.examples.find(e => e.id === focus.exId); if (!ex) return "";
  const r = focus.reasonIdx !== null && focus.reasonIdx !== undefined ? ex.reasons[focus.reasonIdx] : null;
  const explain = r && r.explain ? `<p>${esc(r.explain.replace("{who}", who || "Your"))}</p>` : "";
  return `<div class="plain" id="review-focus"><h3>Requirement under review</h3>
    <p class="quote">${markConditions(ex)}</p>
    ${explain}
    <p class="small">The underlined words are the requirement's conditions: who, how many, how fast. Check them against the definition below.</p></div>`;
}

function hintsText(h) { const used = Object.keys(h || {}).filter(k => h[k]).map(k => "Requirement " + k.slice(1)); return used.length ? used.join(", ") : "none"; }

function mapBlock(selected, openCompare, collapsed, panelShown) {
  const c = CONTENT.concepts, cmp = CONTENT.compares;
  const short = { functional: "Functional", performance: "System performance", usability: "Usability" };
  const node = (k) => `<div class="node n-${k} ${panelShown && selected === k ? "selected" : ""}"><button data-act="select" data-concept="${k}" aria-label="${esc(c[k].label)}"${collapsed ? " disabled" : ""}${panelShown && selected === k ? ' aria-pressed="true"' : ""}>${short[k]}</button>${panelShown && selected === k ? ' <span class="status">(selected)</span>' : ""}</div>`;
  const edge = (k) => collapsed
    ? `<span class="edge e-${k} off" aria-hidden="true">vs</span>`
    : `<button class="edge e-${k} ${panelShown && openCompare === k ? "open" : ""}" data-act="compare" data-key="${k}" aria-label="Compare: ${esc(cmp[k].name)}" title="${esc(cmp[k].name)}">vs</button>`;
  // beside an open review the map has half the width, so it stands upright: Functional above, the two non-functional kinds below
  const lines = panelShown
    ? `<svg class="cmap-lines" viewBox="0 0 420 300" preserveAspectRatio="none" aria-hidden="true">
      <rect x="8" y="150" width="404" height="142" rx="10" class="grp"/>
      <line x1="210" y1="48" x2="108" y2="215"/><line x1="210" y1="48" x2="318" y2="215"/><line x1="108" y1="215" x2="318" y2="215"/><line x1="213" y1="215" x2="213" y2="255"/>
    </svg>`
    : `<svg class="cmap-lines" viewBox="0 0 700 300" preserveAspectRatio="none" aria-hidden="true">
      <rect x="356" y="10" width="334" height="280" rx="10" class="grp"/>
      <line x1="112" y1="170" x2="523" y2="105"/><line x1="112" y1="170" x2="523" y2="235"/><line x1="523" y1="105" x2="523" y2="235"/>
    </svg>`;
  return `<div class="cmap ${panelShown ? "v" : ""}" role="group" aria-label="Concept map: three kinds of requirement and the comparisons between them">
    ${lines}
    <div class="g3" data-graph data-selected="${panelShown && selected ? selected : ""}" data-open="${panelShown ? openCompare : ""}"></div>
    <span class="grp-label">Non-functional</span>
    <span class="glabel n-goal">Requirement types</span><span class="glabel n-nonfunctional">Non-functional</span>
    <span class="dimswitch" role="group" aria-label="Concept map view"><button type="button" data-dim="2d">2D</button><button type="button" data-dim="3d">3D</button></span>
    ${node("functional")}${node("performance")}${node("usability")}
    ${edge("FvP")}${edge("FvU")}${edge("PvU")}
  </div>`;
}

// open: whether the review is shown below the map (it stays closed until something is chosen)
function treeBlock(selected, openCompare, collapsed, reviewFlagNote, focus, who, open) {
  const c = CONTENT.concepts;
  if (open === undefined) open = true;
  if (collapsed) {
    return `<div class="workspace">${mapBlock(selected, openCompare, true, false)}</div><p class="center"><button data-act="openReview">Show the review</button></p><p class="status small center">${reviewFlagNote}</p>`;
  }
  if (!open) return `<div class="workspace">${mapBlock(selected, openCompare, false, false)}</div><p class="status small center map-hint">Select a box to see what it means, or a <strong>vs</strong> to compare two.<span class="hint3d"> Drag to turn the concept map.</span></p>`;
  const cmp = CONTENT.compares[openCompare];
  const defOnly = !!focus;   // a definition review: the requirement and the definition, with no comparison beside them
  const inPair = defOnly || cmp.left.cat === selected || cmp.right.cat === selected;
  return `<div class="workspace split">${mapBlock(inPair ? selected : null, defOnly ? "" : openCompare, false, true)}
  <div class="drawer">
  ${focusBlock(focus, who)}
  <div class="panel" id="review-material">
    <button class="close" data-act="closePanel" aria-label="Close the review">×</button>
    ${courseTag}
    ${inPair ? `<h3 id="concept-heading">${esc(c[selected].label)}</h3>
    <p>${esc(c[selected].def)}</p>
    ${defOnly ? "" : `<h3>${esc(cmp.name)}</h3>`}` : `<h3 id="concept-heading">${esc(cmp.name)}</h3>`}
    ${defOnly ? "" : `<div class="compare">
      <div class="ex"><p class="quote">${esc(cmp.left.text)}</p><p class="small"><span class="tag">${esc(c[cmp.left.cat].label)}</span> ${esc(cmp.left.src)}.</p></div>
      <div class="ex"><p class="quote">${esc(cmp.right.text)}</p><p class="small"><span class="tag">${esc(c[cmp.right.cat].label)}</span> ${esc(cmp.right.src)}.</p></div>
    </div>
    <p class="distinction">${esc(cmp.distinction)}</p>`}
    <details class="more"><summary>Source</summary><p class="source">${esc(CONTENT.source)}</p></details>
    ${inProgress() && state.screen === "map" ? `<p class="panel-go"><button class="primary" data-act="resume">${isGuided() ? "Return to guided questions" : "Return to quiz"}</button></p>` : ""}
  </div></div></div>`;
}

function viewMap() {
  const ip = inProgress();
  const unused = unusedSets();
  let banner = "";
  if (state.returned && state.returned.text) {
    const b = state.returned;
    const more = b.compare === false ? " Check the underlined words against the definition." : " Compare the two examples.";
    banner = `<div class="banner" role="status" id="review-banner" tabindex="-1"><strong>${state.last && state.last.guided ? "From your last guided round:" : "From your last quiz:"}</strong> ${esc(b.text)}${more} <button class="link" data-act="lastResult">Back to the result</button>${checkAction("link") ? " · " + checkAction("link") : ""}</div>`;
  }
  // Two ways to work on the goal. The suggested one is the filled button; one line says why.
  const sug = suggestLevel();
  const gBtn = cls => `<button class="${cls}" data-act="startGuided">${guidedLabel()}</button>`;
  const qBtn = cls => `<button class="${cls}" data-act="start">${quizLabel()}</button>`;
  let primary;
  if (ip) primary = `<button class="primary big" data-act="resume">${isGuided() ? "Return to guided questions" : "Return to quiz"}</button>`;
  else if (sug.level === "guided") primary = `<span class="row center-row">${gBtn("primary big")} ${qBtn("quiet")}</span>`;
  else if (sug.level === "quiz") primary = `<span class="row center-row">${qBtn("primary big")} ${gBtn("quiet")}</span>`;
  else primary = `<span class="hero-done"><span class="row center-row"><button class="primary" data-nav="goals">Back to My projects</button> ${qBtn("quiet")} ${gBtn("quiet")}</span></span>`;
  const collapsed = ip && !state.reviewOpen;
  const open = !!(state.panelOpen || state.returned || state.reviewFocus || (ip && state.reviewOpen));
  const last = state.last && state.last.result;
  const under = ip ? (isGuided() ? "Your guided questions are in progress" : "Your quiz is in progress") : (last ? "" : "2 requirements · about 2 minutes · then your result and a review of anything missed");
  return shell(`
  ${crumb("")}
  <div class="hero">
    <p class="eyebrow">Learning goal · Requirement types</p>
    <div class="sheet goal-sheet"><h1>${esc(CONTENT.goal.title)}</h1>
      <p class="goal-scope"><strong>Includes:</strong> ${esc(CONTENT.goal.scopeLine.includes)}. <strong>Does not include:</strong> ${esc(CONTENT.goal.scopeLine.excludes)}.</p></div>
    ${ip ? "" : scoreBar(last || preparedAttempt().result, state.last && state.last.guided ? "Last guided round" : "Last quiz")}
    <p class="hero-go">${primary}</p>
    ${ip ? "" : `<p class="small status why">${esc(sug.why)}</p>`}
    ${ip ? `<p class="small status">${under}</p>` : `${under ? `<p class="small status">${under}</p>` : ""}<p class="small"><button class="link quiet" data-act="${last ? "lastResult" : "prepared"}">View last result</button> · <button class="link quiet" data-act="history">Results history</button></p>`}
    <details class="more"><summary>See more details</summary>
      ${criteriaBlock()}
      <p class="status small">${statusLine()}</p>
      <p class="small"><strong>Scope.</strong> ${esc(CONTENT.goal.scopeDetail)}</p>
    </details>
  </div>
  <h2 id="review-heading" class="center">Concept map</h2>
  <p class="status small center map-sub">The concepts in this learning goal, and how they relate</p>
  ${banner}
  ${treeBlock(state.selected, state.openCompare, collapsed, isGuided() ? "A guided round is already marked With help." : "Opening it during a quiz counts as help on this quiz.", collapsed ? null : state.reviewFocus, "Your", open)}`, true, true);
}

function viewCheck() {
  const a = state.attempt; const set = CONTENT.sets[a.set];
  const steps = set.examples.length * 2;
  const st = Math.min(Math.max(a.step || 0, 0), steps - 1);
  const i = Math.floor(st / 2), part = st % 2 === 0 ? "cat" : "reason";
  const e = set.examples[i], ans = a.answers[e.id] || {};
  const answered = Object.values(a.answers).reduce((k, x) => k + (x.cat ? 1 : 0) + (x.reason !== undefined ? 1 : 0), 0);
  const segs = Array.from({ length: steps }, (_, j) => `<span class="pseg ${j < st ? "done" : (j === st ? "now" : "")}"></span>`).join("");
  const last = st === steps - 1;
  const guided = !!a.guided, checked = guided && !!(a.checked && a.checked[st]), dis = checked ? " disabled" : "";
  const fb = checked ? guidedFeedback(e, part, ans) : null;
  const body = part === "cat"
    ? `<fieldset id="fs-${e.id}-cat" class="choices tiles"><legend>Which type of requirement is this?</legend>
        ${CONTENT.categories.map(k => `<label><input type="radio" name="${e.id}-cat" value="${k}" ${ans.cat === k ? "checked" : ""}${dis}><span class="ct">${esc(CONTENT.concepts[k].label)}</span>${checked ? (k === e.key ? '<span class="anstag ok">Correct answer</span>' : (ans.cat === k ? '<span class="anstag no">Your answer</span>' : "")) : ""}</label>`).join("")}
      </fieldset>`
    : `<p class="chosen small">${guided && ans.cat && ans.cat !== e.key ? `This requirement is <strong>${esc(CONTENT.concepts[e.key].label)}</strong>` : `You chose <strong>${esc(ans.cat ? CONTENT.concepts[ans.cat].label : "no type yet")}</strong>`}</p>
      <fieldset id="fs-${e.id}-reason" class="choices"><legend>Why?</legend>
        ${e.reasons.map((r, j) => `<label><input type="radio" name="${e.id}-reason" value="${j}" ${ans.reason === j ? "checked" : ""}${dis}><span class="ct">${esc(r.text)}</span>${checked ? (r.correct ? '<span class="anstag ok">Correct answer</span>' : (ans.reason === j ? '<span class="anstag no">Your answer</span>' : "")) : ""}</label>`).join("")}
      </fieldset>`;
  return shell(`
  ${crumb(guided ? "Guided questions" : "Quiz")}
  <div class="check-top">
    <div class="psegs" role="img" aria-label="Question ${st + 1} of ${steps}">${segs}</div>
    <p class="small status" aria-live="polite">Question ${st + 1} of ${steps}${guided ? ' <span class="statechip">Guided</span>' : ""}</p>
  </div>
  <h1 class="visually-hidden">${guided ? "Guided questions" : `Quiz ${esc(set.label)} of ${CONTENT.practiceOrder.length}`}, requirement ${i + 1}</h1>
  <p class="eyebrow center itemlabel">Requirement ${i + 1}</p>
  <div class="material">${courseTag}<p class="statement">${esc(e.text)}</p></div>
  <p class="msg" id="msg" role="alert" tabindex="-1"></p>
  ${guided && !checked ? `<div class="hint lead"><strong>Hint.</strong> ${esc(CONTENT.hint)}</div>` : ""}
  ${body}
  ${fb ? `<div class="feedback ${fb.ok ? "ok" : "no"}" id="feedback" role="status" tabindex="-1">${chip(fb.ok)}<p>${esc(fb.text)}</p></div>` : ""}
  ${!guided && a.hints[e.id] ? `<div class="hint"><strong>Hint.</strong> ${esc(CONTENT.hint)}</div>` : ""}
  <div class="actionbar">
    <div class="left">${st > 0 ? `<button class="quiet" data-act="prev">Back</button>` : `<button class="quiet" data-act="backToMap">Back to learning goal</button>`}</div>
    <div class="right">${guided && !checked ? `<button class="primary big" data-act="checkAnswer">Check answer</button>` : (last ? `<button class="primary big" data-act="submit">${guided ? "See result" : "Submit answers"}</button>` : `<button class="primary big" data-act="next">Continue</button>`)}</div>
  </div>
  ${guided || a.hints[e.id] ? "" : `<p class="center hint-link"><button class="link quiet" data-act="hint" data-ex="${e.id}">Show a hint</button> <span class="small status">(a hint counts as help on this quiz)</span></p>`}
  <p class="visually-hidden">${guided ? "Guided questions: a hint and the explanation come with each question." : `Hints used: ${hintsText(a.hints)}. Review opened during this quiz: ${a.reviewed ? "yes" : "no"}.`}</p>`, true);
}

function resultView(att, opts) {
  const prepared = !!opts.prepared;
  const r = att.result; const set = CONTENT.sets[att.set];
  const who = "Your";
  const rec = recommendation(Object.assign({}, r, { hintsById: att.hints }), true);
  const row = c => {
    const t = reviewTarget(c);
    return `<tr class="${c.met ? "" : "row-gap"}"><td>${esc(c.label)}</td><td>${esc(c.yourAnswer)}</td><td class="${c.met ? "met" : "notmet"}">${chip(c.met)}</td><td>${c.met ? "" : `<button class="link" data-act="review" data-target='${esc(JSON.stringify(t))}'>${esc(targetName(t))}</button>`}</td></tr>`;
  };
  // each requirement heads its own card, so the reader can check the answers against it
  const line = c => {
    const t = reviewTarget(c);
    return `<div class="crit ${c.met ? "" : "row-gap"}"><div class="crit-main"><p class="crit-label">${c.kind === "reason" ? "Reason" : "Type"}</p><p class="crit-answer">${esc(c.yourAnswer)}</p>
      ${c.met ? "" : `<p class="small">Review: <button class="link" data-act="review" data-target='${esc(JSON.stringify(t))}'>${esc(targetName(t))}</button></p>`}</div>${chip(c.met)}</div>`;
  };
  const cards = set.examples.map((ex, i) => `<div class="card answer-card"><p class="eyebrow">Requirement ${i + 1}</p><p class="quote">${esc(ex.text)}</p>
    ${r.criteria.filter(c => c.exId === ex.id).map(line).join("")}</div>`).join("");
  // what an unmet criterion shows; "withReview" adds where to review it (left off for the one the recommendation already names)
  const showText = (c, withReview) => {
    const ex = set.examples.find(e => e.id === c.exId);
    if (prepared && c.id === r.unmet[0].id) return CONTENT.prepared.whatThisShows.replace("The student's", "Your");
    const tail = withReview ? " " + reviewSentence(reviewTarget(c)) : "";
    if (c.kind === "reason") return `For Requirement ${c.example}, the reason needs to change. ${who} reason says: ${q(c.distractor)} The requirement says: ${q(ex.text)}${tail}`;
    return `For Requirement ${c.example}, the type needs to change. You chose ${c.yourAnswer}. Read the requirement again: ${q(ex.text)}${tail}`;
  };
  const first = r.unmet[0];
  const firstSentence = t => { const k = t.search(/[.!?]"?\s/); return k < 0 ? t : t.slice(0, k + 1) + (t[k + 1] === '"' ? '"' : ""); };
  let next = "";
  if (rec.kind === "review") {
    const why = first ? showText(first, false) : rec.text;
    const lead = first && prepared ? (() => { const a = firstSentence(why); const b = firstSentence(why.slice(a.length).trim()); return a + " " + b; })() : why;
    const rest = first && prepared ? why.slice(lead.length).trim() : "";
    next = `<div class="gap-card">
      ${first ? `<p class="eyebrow gap-eyebrow"><span class="chip gap"><span aria-hidden="true">!</span> Incorrect</span> ${esc(first.label)}</p>` : ""}
      <p class="gap-why">${esc(lead)}</p>
      ${rest ? `<details class="more"><summary>More</summary><p>${esc(rest)}</p></details>` : ""}
      <p class="next-label small status">Next step</p>
      <p><button class="primary big" data-act="review" data-target='${esc(JSON.stringify(rec.target))}'>Review: ${esc(targetName(rec.target))}</button></p>
      ${r.unmet.length > 1 ? `<p class="small status">Also incorrect: ${r.unmet.slice(1).map(o => esc(o.label)).join("; ")}. ${rec.note ? esc(rec.note) : ""}</p>` : ""}
    </div>`;
  } else if (rec.kind === "retry") {
    next = `<div class="gap-card"><p class="next-label small status">Next step</p><p class="gap-why">${esc(rec.text)}</p><p>${retryButton(true)}</p></div>`;
  } else if (rec.kind === "exhausted") {
    next = `<div class="gap-card"><p class="gap-why">${esc(rec.text)}</p></div>`;
  }
  const allRight = !prepared && r.metCount === 4;
  const left = unusedSets().length > 0;
  const backGoal = `<button class="quiet" data-act="backToMap">Back to learning goal</button>${switchGoal()}`;
  const done = goalComplete(), doneNote = "This learning goal is complete. You can quiz again at any time.";
  let others;
  if (!allRight) others = prepared ? `<p class="row center-row"><button class="quiet" data-act="map">Back to learning goal</button></p>` : `<p class="row center-row">${backGoal}</p>`;
  else if (r.guided) others = `<p class="row center-row">${startBtn("primary", quizLabel())} ${backGoal}</p>
       <p class="center small status stop-note">${done ? doneNote : "To show this without help, take the quiz."}</p>`;
  else if (r.support) others = `<p class="row center-row"><button class="primary" data-nav="goals">Back to My projects</button> ${startBtn("quiet", "Quiz again")}${switchGoal()}</p>
       <p class="center small status stop-note">${done ? doneNote : "To show this without help, quiz again without a hint or the review."}</p>`;
  else if (goalComplete()) others = `<p class="row center-row"><button class="primary" data-nav="goals">Back to My projects</button> ${startBtn("quiet", "Quiz again")}${switchGoal()}</p>
       <p class="center small status stop-note">${doneNote}</p>`;
  else others = `<p class="row center-row">${startBtn("primary", "Take the other quiz")} ${backGoal}</p>
       <p class="center small status stop-note">This quiz is correct without help. Take the other quiz to complete this learning goal.</p>`;
  const supportNote = (!r.anyHint && r.reviewed) ? `<p class="small">You used no hints, but you opened the review, so this result is marked With help.</p>` : "";
  return shell(`
  ${crumb("Result", allRight)}
  <div class="hero result-hero">
    ${scoreBar(r)}
    <h1>${esc(allRight ? "All four answers are correct." : headline(r))}</h1>
    <p>${r.metCount < 4 ? `<span class="chip big ${statusClass("Review needed")}">Review needed</span>${r.support ? ` <span class="chip big ${statusClass("With help")}">With help</span>` : ""}` : `<span class="chip big ${statusClass(r.status)}">${esc(r.status)}</span>`}</p>
    ${allRight ? `<p class="support-line">${esc(r.guided ? "This was a guided round: a hint and the explanation came with each question, so this result is marked With help." : supportSentence(att.hints, r.reviewed))}</p>` : ""}
  </div>
  ${allRight ? "" : next}
  ${allRight ? "" : others}
  ${allRight ? `<p class="eyebrow answers-label">Your four answers</p><div class="answers shown">${cards}</div>${others}` : ""}
  <details class="more answers-more"><summary>${allRight ? "About this result" : "See your four answers"}</summary>
    ${allRight ? "" : `<div class="answers">${cards}</div>`}
    <p class="status small">${r.guided ? "Guided questions: a hint and the explanation were shown with every question." : `Hints used: ${hintsText(att.hints)}. Review opened during this quiz: ${r.reviewed ? "yes" : "no"}.`}</p>
    ${supportNote}
    <p class="source">${esc(CONTENT.source)}</p>
    <p class="small status">This result is about these two requirements only. The app cannot tell if you used help from outside it.</p>
  </details>`, !prepared);
}

// From a review: start a quiz, or go back to the one in progress. Never both.
function checkAction(cls) {
  if (inProgress()) return `<button class="${cls}" data-act="resume">${isGuided() ? "Return to guided questions" : "Return to quiz"}</button>`;
  // after a gap the suggested step is guided questions; under a review the quiz stays available beside it
  if (suggestLevel().level === "guided") return `<button class="${cls}" data-act="startGuided">${guidedLabel()}</button>` + (cls === "primary" ? ` <button class="quiet" data-act="start">${quizLabel()}</button>` : "");
  return `<button class="${cls}" data-act="start">${quizLabel()}</button>`;
}

function switchGoal() { return state.goalB ? ' <button class="quiet" disabled>Switch to: Usability requirement</button>' : ""; }
function retryButton(primary) { return startBtn(primary ? "primary" : "", quizLabel()); }
// A button that starts a quiz. While a round is in progress it returns to that round instead, and says so.
function startBtn(cls, label) {
  if (inProgress()) return `<button class="${cls}" data-act="resume">${isGuided() ? "Return to guided questions" : "Return to quiz"}</button>`;
  return `<button class="${cls}" data-act="start">${label}</button>`;
}

function viewResult() { return resultView(state.last, { prepared: false }); }

function preparedAttempt() {
  const p = CONTENT.prepared;
  return { set: p.set, answers: p.answers, hints: p.hints, reviewed: p.reviewed, submitted: true, result: score(p.set, p.answers, p.hints, p.reviewed) };
}
function viewPrepared() { return resultView(preparedAttempt(), { prepared: true }); }

// Results history: the prepared result, then every quiz submitted in this session, oldest first.
function viewHistory() {
  const earlierDate = () => { const d = new Date(Date.now() - 5 * 864e5); d.setHours(16, 12, 0, 0); return d.toISOString(); };   // the earlier result was recorded five days before today
  const when = iso => { try { return new Date(iso).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; } };
  const rows = [{ a: preparedAttempt(), prepared: true }].concat(state.attempts.map(x => ({ a: x })));
  const anyHint = x => Object.values(x.hints || {}).some(Boolean);
  const help = x => x.guided ? "Guided" : (anyHint(x) && x.result.reviewed ? "Hint and review" : (anyHint(x) ? "Hint" : (x.result.reviewed ? "Review" : "")));
  const body = rows.map((x, n) => {
    const r = x.a.result, first = (r.unmet && r.unmet[0]) || r.criteria.find(c => !c.met), h = help(x.a);
    const open = x.prepared ? '<button class="link" data-act="prepared">Open</button>' : (n === rows.length - 1 && state.last ? '<button class="link" data-act="lastResult">Open</button>' : "");
    return `<tr><td>${n + 1}</td><td>${esc(x.prepared ? when(earlierDate()) : when(x.a.at))}</td><td>${x.a.guided ? "Guided questions" : "Quiz"}</td><td><strong>${r.metCount} of 4</strong></td><td>${h ? `<span class="statechip">${h}</span>` : "No"}</td><td>${first ? `<span class="gapchip">${esc(targetName(reviewTarget(first)))}</span>` : "None"}</td><td>${open}</td></tr>`;
  }).join("");
  return `<nav class="crumb" aria-label="Where you are"><a href="#" data-nav="goals">My projects</a><span aria-hidden="true">›</span><a href="${projectHref()}">${esc(CONTENT.goal.course)}</a><span aria-hidden="true">›</span><a href="#" data-nav="map">Requirement types</a><span aria-hidden="true">›</span><strong>Results history</strong></nav>
  <div class="setup wide"><h1 tabindex="-1">Results history</h1><p class="lead">Every quiz and guided round you have taken for this learning goal, oldest first.</p>
  <div class="histwrap"><table class="hist"><thead><tr><th>No.</th><th>Date</th><th>Round</th><th>Result</th><th>Help used</th><th>Gap named</th><th><span class="visually-hidden">Open</span></th></tr></thead><tbody>${body}</tbody></table></div>
  <div class="actions"><button class="quiet" data-nav="map">Back to learning goal</button></div></div>`;
}

function viewPreparedMap() {
  // Map after Review from the prepared result: display only, nothing saved
  const pr = state.preparedReview || {};
  const sel = pr.selected || "functional";
  const cmp = pr.openCompare || CONTENT.concepts[sel].defaultCompare;
  return shell(`
  ${crumb("Review", true)}
  <div class="banner" role="status" id="review-banner" tabindex="-1"><strong>${state.last ? "From this earlier result:" : "From your last quiz:"}</strong> For Requirement 1, your reason was correct. The type should be system performance because the requirement limits response time. You chose Functional. <button class="link" data-act="prepared">Back to the result</button></div>
  <h1 class="center small-h1">${esc(CONTENT.compares[cmp].name)}</h1>
  ${treeBlock(sel, cmp, false, "", pr.focus || null, "Your")}
  <p class="row center-row review-actions">${checkAction("primary")} <button class="quiet" data-act="map">Back to learning goal</button></p>
  ${inProgress() ? `<p class="center small status">${isGuided() ? "A guided round is already marked With help." : "Opening this review during a quiz counts as help on that quiz."}</p>` : ""}`, false, true);
}

/* ---------- actions ---------- */

function startCheck(guided) {
  if (inProgress()) { state.screen = "check"; render(); return; }   // a round already started is returned to, never replaced
  const set = nextSet();
  state.attempt = { set, answers: {}, hints: {}, reviewed: false, submitted: false, result: null, step: 0, guided: !!guided, checked: {} };
  state.reviewOpen = false; state.panelOpen = false; state.returned = null; state.reviewFocus = null; state.screen = "check"; render();
}

function collectAnswers() {
  const a = state.attempt; const set = CONTENT.sets[a.set];
  set.examples.forEach(e => {
    // only what is on screen is read; every answer is already saved the moment it is chosen
    const cat = document.querySelector(`input[name="${e.id}-cat"]:checked`);
    const reason = document.querySelector(`input[name="${e.id}-reason"]:checked`);
    a.answers[e.id] = a.answers[e.id] || {};
    if (cat) a.answers[e.id].cat = cat.value;
    if (reason) a.answers[e.id].reason = Number(reason.value);
  });
}

// Say what is missing on the question that needs it
function showMissing(text) {
  const fs = document.querySelector("#app fieldset.choices");
  if (fs) fs.classList.add("missing");
  const msg = document.getElementById("msg");
  if (msg) msg.textContent = text;
  const first = fs && fs.querySelector("input"); if (first) first.focus({ preventScroll: true });
  save();
}
// first unanswered question as a step number, or -1
function firstMissing(a, set) {
  for (let i = 0; i < set.examples.length; i++) { const ans = a.answers[set.examples[i].id] || {};
    if (!ans.cat) return i * 2; if (ans.reason === undefined) return i * 2 + 1; }
  return -1;
}

function nextExample() {
  collectAnswers();
  const a = state.attempt; const set = CONTENT.sets[a.set];
  const st = a.step || 0, e = set.examples[Math.floor(st / 2)], ans = a.answers[e.id] || {};
  const done = st % 2 === 0 ? !!ans.cat : ans.reason !== undefined;
  if (!done) { showMissing("Choose one to continue."); return; }
  a.step = st + 1; render();
}

// Guided round: lock the answer on this question and show whether it is right, and why
function checkAnswer() {
  collectAnswers();
  const a = state.attempt; const set = CONTENT.sets[a.set];
  const st = a.step || 0, e = set.examples[Math.floor(st / 2)], ans = a.answers[e.id] || {};
  const done = st % 2 === 0 ? !!ans.cat : ans.reason !== undefined;
  if (!done) { showMissing("Choose one, then check your answer."); return; }
  a.checked = a.checked || {}; a.checked[st] = true; render("feedback");
}

function submit() {
  collectAnswers();
  const a = state.attempt; const set = CONTENT.sets[a.set];
  const miss = firstMissing(a, set);
  if (miss >= 0) {
    if ((a.step || 0) !== miss) { a.step = miss; render(); }
    showMissing("Answer the type and reason for both requirements before submitting.");
    return;
  }
  submitAttempt();
}

function submitAttempt() {
  const a = state.attempt;
  a.submitted = true;
  a.result = score(a.set, a.answers, a.hints, a.reviewed);
  if (a.guided) { a.result.support = true; a.result.guided = true; a.result.status = "With help"; }   // a guided round never counts as without help
  a.version = CONTENT.version; a.at = new Date().toISOString();
  state.usedSets.push(a.set);
  state.attempts.push(a);
  state.last = a; state.attempt = null; state.returned = null; state.reviewFocus = null; state.screen = "result"; render();
}

// Selection a target opens: the concept and comparison, and for an own-definition target the requirement to underline
function selectionFor(target) {
  if (target.compare) return { selected: target.concept || CONTENT.compares[target.compare].left.cat, openCompare: target.compare, focus: null };
  return { selected: target.own, openCompare: CONTENT.concepts[target.own].defaultCompare, focus: target.set && target.exId ? { set: target.set, exId: target.exId, reasonIdx: target.reasonIdx } : null };
}

function goReview(target, fromPrepared) {
  const sel = selectionFor(target);
  if (inProgress()) state.attempt.reviewed = true;   // a review opened during a quiz is help on that quiz
  if (fromPrepared) {
    state.preparedReview = { target, selected: sel.selected, openCompare: sel.openCompare, focus: sel.focus };
    state.screen = "preparedMap"; render("review-banner"); return;
  }
  state.selected = sel.selected; state.openCompare = sel.openCompare; state.reviewFocus = sel.focus; state.panelOpen = true;
  if (inProgress()) state.reviewOpen = true;
  const r = state.last && state.last.result;
  // the banner describes the criterion this review came from, not always the first unmet one
  const f = r && (r.criteria.find(c => c.id === target.crit && !c.met) || r.unmet[0]);
  state.returned = f ? { text: bannerText(f, CONTENT.sets[state.last.set]), compare: !!target.compare } : null;
  state.screen = "map"; render("review-banner");
}

// An answer is saved the moment it changes, so a reload keeps it
function applyAnswer(name, value) {
  if (!inProgress()) return false;
  const m = /^(e\d+)-(cat|reason)$/.exec(name); if (!m) return false;
  if (state.attempt.guided && state.attempt.checked && state.attempt.checked[state.attempt.step || 0]) return false;   // a checked answer stays as given
  const a = state.attempt; a.answers[m[1]] = a.answers[m[1]] || {};
  if (m[2] === "cat") a.answers[m[1]].cat = value; else a.answers[m[1]].reason = Number(value);
  return true;
}

if (typeof document !== "undefined") {
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-act],[data-nav]"); if (!el) return;
    ev.preventDefault();
    const nav = el.getAttribute("data-nav");
    if (nav === "start") { if (state.screen === "check") collectAnswers(); state.screen = "goals"; render(); return; }
    if (nav === "goals") { if (state.screen === "check") collectAnswers(); state.screen = "goals"; render(); return; }
    if (nav === "map") { if (state.screen === "check") collectAnswers(); state.screen = inProgress() || true ? "map" : "map"; render(); return; }
    const act = el.getAttribute("data-act");
    switch (act) {
      case "reset": reset(); render(); break;
      case "startPage": state.screen = "goals"; render(); break;
      case "prepared": state.returned = null; state.screen = "prepared"; render(); break;
      case "map": state.screen = "map"; render(); break;
      case "none": break;   // designed control with nothing behind it yet
      case "start": startCheck(false); break;
      case "startGuided": startCheck(true); break;
      case "checkAnswer": checkAnswer(); break;
      case "resume": state.screen = "check"; render(); break;
      case "history": state.screen = "history"; render(); break;
      case "lastResult": state.screen = state.last ? "result" : "prepared"; render(); break;
      case "next": nextExample(); break;
      case "prev": collectAnswers(); state.attempt.step = Math.max(0, (state.attempt.step || 0) - 1); render(); break;
      case "closePanel": if (state.screen === "preparedMap") { state.screen = "prepared"; render(); break; } state.panelOpen = false; state.returned = null; state.reviewFocus = null; if (inProgress()) state.reviewOpen = false; render("review-heading"); break;
      case "backToMap": if (state.screen === "check") collectAnswers(); state.screen = "map"; render(); break;
      case "openReview": state.reviewOpen = true; state.panelOpen = true; if (inProgress()) state.attempt.reviewed = true; render("review-material"); break;
      case "select": {
        const k = el.getAttribute("data-concept");
        if (state.screen === "preparedMap") { // the prepared review has its own selection; nothing is recorded
          state.preparedReview = Object.assign({}, state.preparedReview, { selected: k, openCompare: CONTENT.concepts[k].defaultCompare, focus: null });
        } else {
          state.selected = k; state.openCompare = CONTENT.concepts[k].defaultCompare; state.reviewFocus = null; state.panelOpen = true;
          // support is recorded only when the review is actually shown
          if (inProgress() && state.reviewOpen) state.attempt.reviewed = true;
        }
        render(state.reviewOpen || !inProgress() || state.screen === "preparedMap" ? "concept-heading" : "review-heading"); break; }
      case "compare": {
        const k = el.getAttribute("data-key");
        if (state.screen === "preparedMap") state.preparedReview = Object.assign({}, state.preparedReview, { openCompare: k });
        else { state.openCompare = k; state.panelOpen = true; if (state.reviewFocus) { state.reviewFocus = null; state.returned = null; }   // leaving a definition review for a comparison
          if (inProgress() && state.reviewOpen) state.attempt.reviewed = true; }
        render("concept-heading"); break; }
      case "hint": { collectAnswers(); state.attempt.hints[el.getAttribute("data-ex")] = true; render(); break; }
      case "submit": submit(); break;
      case "review": goReview(JSON.parse(el.getAttribute("data-target")), state.screen === "prepared"); break;
    }
  });
  // radios: save on every change, mouse or keyboard, without re-rendering (focus stays put)
  document.addEventListener("change", (ev) => {
    const el = ev.target;
    if (el && el.matches && el.matches('input[type="radio"]') && applyAnswer(el.name, el.value)) {
      save();
      const fs = el.closest("fieldset"); if (fs) fs.classList.remove("missing");
      const n = Object.values(state.attempt.answers).reduce((k, x) => k + (x.cat ? 1 : 0) + (x.reason !== undefined ? 1 : 0), 0);
      const msg = document.getElementById("msg"); if (msg) msg.textContent = "";
    }
  });
  // A link from another page can open one place directly: #goal, #result or #history.
  const openFromLink = () => {
    // "#goal", "#history", "#result" and "#home" open a screen; a trailing 2 ("#goal2") also records that the project now has two learning goals
    let h = location.hash; const two = /2$/.test(h); if (two) h = h.slice(0, -1);
    const want = { "#goal": "map", "#history": "history", "#result": state.last ? "result" : "prepared", "#home": "goals" }[h];
    if (!want) return false;
    if (state.screen === "check") collectAnswers();
    if (two) { state.goalB = true; try { sessionStorage.setItem("ee-goalb", "1"); } catch (x) {} }
    state.screen = want; try { history.replaceState(null, "", location.pathname + location.search); } catch (x) {}
    return true;
  };
  window.addEventListener("hashchange", () => { if (openFromLink()) render(); });
  document.addEventListener("keydown", ev => {
    if (ev.key !== "Escape") return;
    const x = document.querySelector('#app .panel .close[data-act="closePanel"]'); if (x) x.click();
  });
  openFromLink();
  render();
}

if (typeof module !== "undefined") module.exports = { CONTENT, score, recommendation, headline, supportSentence, reviewTarget, pairKey, targetName, reviewSentence,
  markConditions, bannerText, selectionFor,
  // view-level access for tests: rendering is string-only, so it runs without a browser
  __test: { goalSummary, getState: () => state, setState: s => { state = Object.assign(defaultState(), s); }, defaultState,
    viewGoals, viewStart, viewMap, viewCheck, viewResult, viewPrepared, viewPreparedMap, viewHistory, goReview, applyAnswer, startCheck, submitNow: () => { state.attempt && submitAttempt(); } } };

// Back or Forward can bring this page back from the browser's memory exactly as it was left. The work saved since then
// is newer than the copy this page holds, so the page takes the saved work before it shows or saves anything.
if (typeof window !== "undefined") window.addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  const shown = history.state && history.state.screen;
  state = load();
  let to = shown || state.screen;
  if (to === "check" && !inProgress()) to = "map";
  if (to === "result" && !state.last) to = "goals";
  state.screen = to; render();
});

if (typeof window !== "undefined") window.addEventListener("popstate", (e) => {
  if (!e.state || !e.state.screen) return;
  if (state.screen === "check") collectAnswers();
  let to = e.state.screen;
  if (to === "check" && !inProgress()) to = "map";
  if (to === "result" && !state.last) to = "goals";
  state.screen = to; try { history.replaceState({ screen: to }, ""); } catch (x) {}
  render();
});
