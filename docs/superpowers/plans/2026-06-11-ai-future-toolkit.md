# AI for Your Future — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and QA a single-page GitHub Pages site of copyable AI prompts for foster youth finishing high school, ready to publish before tomorrow's talk.

**Architecture:** One static page (`index.html` + `styles.css` + `app.js`), no build step, no dependencies. Content sections are appended into `<main>` task by task using shared component markup (prompt cards, path steps). JS adds copy-to-clipboard, scroll-spy nav, and reveal animations last.

**Tech Stack:** Vanilla HTML/CSS/JS, Google Fonts (Plus Jakarta Sans + Caveat), inline Lucide SVG icons, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-06-11-ai-future-toolkit-design.md` — read it first; it defines tokens, contrast rules, and the QA gate.

**Testing approach:** No JS framework tests (static content page — YAGNI). Each task ends with a concrete verification step (file/grep check or browser check). Task 10 is the full headless-browser QA gate from the spec.

---

### Task 1: Scaffold — skeleton, tokens, nav, hero

**Files:**
- Create: `index.html`, `styles.css`, `.nojekyll`, `favicon.svg`

- [ ] **Step 1: Create `.nojekyll`** (empty file) and `favicon.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="#FFFBEB"/>
  <circle cx="16" cy="20" r="7" fill="#D97706"/>
  <rect x="4" y="20" width="24" height="8" fill="#FFFBEB"/>
  <path d="M4 20h24" stroke="#312E81" stroke-width="2.5" stroke-linecap="round"/>
</svg>
```

- [ ] **Step 2: Create `index.html` skeleton.** Head: charset, `<meta name="viewport" content="width=device-width, initial-scale=1">`, title `AI for Your Future — Life After High School Toolkit`, meta description (`Free AI tools and ready-to-use prompts to help you plan careers, jobs, school, and independent life after high school.`), theme-color `#FFFBEB`, favicon link, Google Fonts preconnect + stylesheet for `Plus+Jakarta+Sans:wght@400;600;700;800` and `Caveat:wght@600` with `display=swap`, then `styles.css` and deferred `app.js`. Body:

```html
<a class="skip-link" href="#main">Skip to content</a>
<header class="topbar">
  <a class="brand" href="#top">AI for Your Future</a>
  <nav class="chipnav" aria-label="Topics">
    <a href="#mentor">Mentor</a><a href="#careers">Careers</a><a href="#path">Plan</a>
    <a href="#job">Job-Ready</a><a href="#interviews">Interviews</a><a href="#skills">Skills</a>
    <a href="#future">Future</a><a href="#life">Life</a><a href="#staysmart">Stay Smart</a>
  </nav>
</header>
<main id="main">
  <section class="hero" id="top">
    <p class="accent">your next chapter starts here</p>
    <h1>AI for Your Future</h1>
    <p class="lede">Free AI tools and ready-to-use prompts to help you plan what comes after
    high school. Copy a prompt, paste it into a free AI, and start building your plan —
    no sign-up, no cost, yours to keep.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="#getting-started">Get started</a>
      <a class="btn btn-ghost" href="#mentor">Jump to the prompts</a>
    </div>
  </section>
  <section id="getting-started" aria-labelledby="getting-started-h"></section>
  <section id="mentor" aria-labelledby="mentor-h"></section>
  <section id="careers" aria-labelledby="careers-h"></section>
  <section id="path" aria-labelledby="path-h"></section>
  <section id="job" aria-labelledby="job-h"></section>
  <section id="interviews" aria-labelledby="interviews-h"></section>
  <section id="skills" aria-labelledby="skills-h"></section>
  <section id="future" aria-labelledby="future-h"></section>
  <section id="life" aria-labelledby="life-h"></section>
  <section id="staysmart" aria-labelledby="staysmart-h"></section>
</main>
<footer class="footer"></footer>
```

- [ ] **Step 3: Create `styles.css`** — tokens, base, topbar, hero. Use exactly these tokens (from spec):

```css
:root{
  --bg:#FFFBEB; --surface:#FFFFFF; --text:#1E293B; --text-strong:#0F172A;
  --muted:#64748B; --primary:#B45309; --primary-hover:#92400E; --on-primary:#FFFFFF;
  --indigo:#312E81; --prompt-tint:#FFF7E0; --border:#F0E4CC;
  --radius:16px; --shadow:0 1px 2px rgba(49,46,129,.06),0 8px 24px -12px rgba(180,83,9,.18);
}
@media (prefers-color-scheme:dark){:root{
  --bg:#0F1119; --surface:#1A1D2A; --text:#F1F5F9; --text-strong:#FFFFFF;
  --muted:#94A3B8; --primary:#FBBF24; --primary-hover:#F59E0B; --on-primary:#1A1D2A;
  --indigo:#A5B4FC; --prompt-tint:#23202E; --border:rgba(255,255,255,.10); --shadow:none;
}}
*{box-sizing:border-box} html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--bg);color:var(--text);font:400 1rem/1.6 "Plus Jakarta Sans",system-ui,sans-serif}
h1,h2,h3{color:var(--text-strong);line-height:1.15;text-wrap:balance}
h1{font-size:clamp(2.25rem,6vw,3.5rem);font-weight:800;margin:.25rem 0 1rem}
h2{font-size:clamp(1.5rem,3.5vw,2rem);font-weight:700;margin:0 0 .5rem}
.accent{font:600 1.5rem/1 Caveat,cursive;color:var(--primary);margin:0}
section{scroll-margin-top:84px;padding:clamp(40px,7vw,72px) 20px;max-width:1100px;margin:0 auto}
p{max-width:70ch}
```

Topbar: `position:sticky;top:0;z-index:100`, bg `color-mix(in srgb, var(--bg) 88%, transparent)` + `backdrop-filter:blur(8px)`, bottom border, flex row, brand w800. `.chipnav`: `display:flex;gap:8px;overflow-x:auto;scrollbar-width:none`, chips = `padding:10px 14px;min-height:44px;border-radius:999px;font-weight:600;font-size:.875rem;color:var(--text);white-space:nowrap`, `.is-active` chip = `background:var(--primary);color:var(--on-primary)`. Edge fade via `mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent)` on mobile. Buttons: `.btn{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:12px 22px;border-radius:999px;font-weight:700;text-decoration:none;cursor:pointer}`, `.btn-primary{background:var(--primary);color:var(--on-primary)}` hover→`--primary-hover`, `.btn-ghost{color:var(--text-strong);border:1.5px solid var(--border)}`. `.skip-link` visually hidden until `:focus` (then fixed top-left, surface bg). `:focus-visible{outline:2px solid var(--primary);outline-offset:2px}`. Hero: centered, `padding-top:clamp(56px,10vw,110px)`.

- [ ] **Step 4: Verify.** Run: `Get-ChildItem` → 4 files exist. Open `index.html` via browse skill (or `start index.html`): hero renders, fonts load, chips scroll horizontally at 375px, no horizontal page scroll.

- [ ] **Step 5: Commit:** `git add -A; git commit -m "feat: scaffold page skeleton, design tokens, nav and hero"`

---

### Task 2: Components + Getting Started section

**Files:**
- Modify: `index.html` (fill `#getting-started`), `styles.css` (append components)

- [ ] **Step 1: Add component CSS** (append to `styles.css`):

```css
.section-head{display:flex;align-items:center;gap:12px;margin-bottom:4px}
.section-head svg{width:28px;height:28px;color:var(--primary);flex:none}
.why{color:var(--muted);margin:0 0 24px;font-size:1.0625rem}
.grid{display:grid;gap:16px}
@media(min-width:768px){.grid-2{grid-template-columns:1fr 1fr}.grid-3{grid-template-columns:repeat(3,1fr)}}
.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
  padding:20px;box-shadow:var(--shadow)}
.prompt-card .prompt{background:var(--prompt-tint);border-left:3px solid var(--primary);
  border-radius:10px;padding:14px 16px;margin:0;font-weight:500;color:var(--text-strong)}
.prompt-card .hint{font-size:.875rem;color:var(--muted);margin:12px 0 0}
.prompt-card .hint b{color:var(--text);font-weight:600}
.copy-btn{margin-top:14px;border:none;background:var(--primary);color:var(--on-primary);
  display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:10px 18px;
  border-radius:999px;font:700 .875rem "Plus Jakarta Sans",sans-serif;cursor:pointer;
  transition:transform .15s ease,background .15s ease}
.copy-btn:hover{background:var(--primary-hover)} .copy-btn:active{transform:scale(.97)}
.copy-btn svg{width:16px;height:16px}
.copy-btn.copied{background:#15803D;color:#fff}
@media (prefers-color-scheme:dark){.copy-btn.copied{background:#4ADE80;color:#0F1119}}
.tool-card{display:flex;flex-direction:column;gap:6px}
.tool-card a{color:var(--text-strong);font-weight:700;font-size:1.125rem;text-decoration:none;
  display:inline-flex;align-items:center;gap:6px}
.tool-card a:hover{color:var(--primary)}
.badge{align-self:flex-start;background:var(--prompt-tint);color:var(--primary);
  font-size:.75rem;font-weight:700;padding:4px 10px;border-radius:999px;letter-spacing:.02em}
.step-badge{flex:none;width:32px;height:32px;border-radius:999px;background:var(--indigo);
  color:#fff;display:grid;place-items:center;font-weight:800;font-size:.9375rem}
@media (prefers-color-scheme:dark){.step-badge{color:#0F1119}}
.path-step{display:flex;gap:14px}.path-step>div{flex:1}
.then{color:var(--muted);font-weight:600;font-size:.8125rem;margin:10px 0 10px 9px;
  border-left:2px dashed var(--border);padding:2px 0 2px 21px}
.more-label{font-size:.8125rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;
  color:var(--muted);margin:28px 0 12px}
```

- [ ] **Step 2: Prompt-card markup pattern** — use this exact structure everywhere (copy text lives in `.prompt`, JS reads it; `[brackets]` mark personalization):

```html
<article class="card prompt-card">
  <p class="prompt">PROMPT TEXT</p>
  <p class="hint"><b>Make it yours:</b> HINT TEXT</p>
  <button class="copy-btn" type="button" aria-label="Copy prompt: FIRST FEW WORDS…">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
    <span>Copy prompt</span>
  </button>
</article>
```

Path steps wrap a prompt card: `<div class="path-step"><span class="step-badge" aria-hidden="true">1</span><div><h3>Step title</h3> …prompt card… </div></div>`, with `<p class="then">then →</p>` between steps. Prompt cards without hints omit the `.hint` line.

**Heading conventions (all tasks):** every section `h2` carries `id="<section-id>-h"` to satisfy the skeleton's `aria-labelledby` (e.g. `#careers` → `<h2 id="careers-h">`). Card titles directly under an `h2` are `h3`; card titles under an `h3` subheading are `h4`.

- [ ] **Step 3: Fill `#getting-started`:** h2 (`id="getting-started-h"`) "Getting started", why-line "Three free AI assistants — pick any one. They all work with every prompt on this page." Then `.grid.grid-3` of tool cards:
  - **ChatGPT** → `https://chatgpt.com` — "The most widely used AI assistant."
  - **Claude** → `https://claude.ai` — "Great at writing, plans, and step-by-step help."
  - **Gemini** → `https://gemini.google.com` — "Built into Google — works with your Google account."
  Each: `<span class="badge">Free</span>`, name as external link (`target="_blank" rel="noopener"`, external-link icon `<svg…><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`), description.
  Below, `<h3>` "Four rules for good prompts" + `.grid.grid-2` of plain cards, each `<h4>` title + `<p>`: **1. Be specific.** "The more detail you give, the better the answer." / **2. Tell it about you.** "Your situation, your city, your goals — context changes everything." / **3. Ask follow-ups.** "The first answer is a starting point. Say 'go deeper on #2' or 'make it simpler.'" / **4. Double-check what matters.** "Dates, money, requirements — confirm important facts with an official source."

- [ ] **Step 4: Verify.** Browser: tool cards in 3 columns ≥768px / stacked at 375px; links open in new tab with external-link icons; rule cards render 2-up ≥768px. (Prompt cards first appear in Task 3; copy buttons stay inert until Task 8.)

- [ ] **Step 5: Commit:** `git add -A; git commit -m "feat: card components and Getting Started section"`

---

### Task 3: Section 1 — Your 24/7 Mentor

**Files:** Modify: `index.html` (fill `#mentor`)

- [ ] **Step 1: Fill section.** Header: sparkles icon (`<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>`), h2 `id="mentor-h"` "Your 24/7 mentor", why-line: "Imagine having a mentor you can ask anything, any time, for free. That's what AI can be — start with these." Then `.grid.grid-2` with 6 prompt cards:

1. `I want to become an electrician. What should I do after high school?` — hint: swap **electrician** for any job you're curious about.
2. `What careers pay over $80,000 without requiring a four-year degree?` — hint: change the number to whatever salary you want to aim for.
3. `Help me compare college, trade school, and military options.` — hint: add "for someone interested in [your interest]" to make it personal.
4. `I'm 18 and aging out of foster care in [your state]. What programs, scholarships, and benefits exist specifically to help me with housing, college, and jobs?` — hint: put in your state — there are real programs (like ETV) most people never hear about.
5. `I feel unsure about what to do after graduation. Ask me 5 questions, one at a time, then suggest 3 possible paths based on my answers.` — hint: answer honestly — there are no wrong answers.
6. `Explain [FAFSA / a lease / a W-2 / credit] to me like I'm 18 and hearing about it for the first time.` — hint: works for anything confusing — paperwork, forms, money words.

- [ ] **Step 2: Verify:** `(Select-String -Path index.html -Pattern 'class="card prompt-card"' -AllMatches).Matches.Count` → 6. In the browser: amber quote blocks, hints, and copy buttons render in a 2-up grid ≥768px.

- [ ] **Step 3: Commit:** `git add -A; git commit -m "feat: mentor section with 6 prompts"`

---

### Task 4: Sections 2–3 — Career Discovery Path

**Files:** Modify: `index.html` (fill `#careers`, `#path`)

- [ ] **Step 1: Fill `#careers`.** Compass icon (`<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>`), h2 "Discover careers", why: "Sometimes the right career starts with asking the right question. This path takes you from 'no idea' to a real plan — it's the same demo from the talk." Then **Career Discovery Path steps 1–2** (path-step markup, `then →` between):
  - **Step 1 — Find careers that fit you:** `I enjoy technology, helping people, and solving problems. What careers might fit me?` — hint: swap in **your** three interests.
  - **Step 2 — Reality-check one career:** `Tell me more about [career from step 1]. What does a typical day look like, what does it pay starting out and after 5 years, and what's the fastest way to get started without a four-year degree?` — hint: run it for your top 2–3 picks and compare.
  Then `.more-label` "More to try" + 1 bonus card: `Give me 10 careers most people have never heard of that don't require a four-year degree and pay over $60,000.` (no hint).

- [ ] **Step 2: Fill `#path`.** Map icon (`<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>`), h2 "Plan your path", why: "College, trade school, certifications — whatever you pick, AI can map the route and find money to pay for it." **Steps 3–4:**
  - **Step 3 — Build your roadmap:** `I want to become a cybersecurity professional. Create a roadmap starting after high school.` — hint: swap **cybersecurity professional** for the career you picked in step 2.
  - **Step 4 — Find programs and money:** `Find certificate programs, community colleges, and apprenticeships near [your city] for [career]. Include cost, how long they take, and scholarships or free options I might qualify for as a former foster youth.` — hint: your city + your career. Then verify deadlines on the school's own site.
  `.more-label` "More to try" + bonus: `What scholarships and tuition waivers exist for foster youth in [your state]? List what each covers, deadlines, and where to apply.` — hint: your state. Many states waive college tuition for foster youth — really.

- [ ] **Step 3: Verify:** step badges 1–4 render in order, dashed "then →" connectors between steps, both sections show "More to try".

- [ ] **Step 4: Commit:** `git add -A; git commit -m "feat: career discovery path (sections 2-3)"`

---

### Task 5: Sections 4–5 — First Job Path

**Files:** Modify: `index.html` (fill `#job`, `#interviews`)

- [ ] **Step 1: Fill `#job`.** Briefcase icon (`<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>`), h2 "Get job-ready", why: "From 'I need a job' to a finished application — resume, email, everything. No work experience needed." **First Job Path steps 1–3:**
  - **Step 1 — Find real openings:** `What entry-level jobs near [your city] hire 18-year-olds with no experience and pay above minimum wage? Which ones could grow into a career?` — hint: your city or zip code. Add "that I can reach by bus" if you need to.
  - **Step 2 — Build your resume:** `Create a resume for a high school senior with volunteer experience but no work experience.` — hint: after it answers, paste in your real classes, volunteer work, sports, or anything you've helped with — it all counts.
  - **Step 3 — Write the application email:** `Write a short, professional email applying for the [job title] opening at [company]. I'm 18, reliable, and a fast learner. Keep it friendly and confident.` — hint: job title + company from step 1.
  `.more-label` + bonus: `Turn what I've done into resume bullet points: [describe it — babysitting, helping at school, volunteering, fixing things].` — hint: describe it in your own words; let AI make it sound professional. It is.

- [ ] **Step 2: Fill `#interviews`.** Mic icon (`<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>`), h2 "Practice interviews", why: "Confidence comes from practice. AI will play the interviewer as many times as you need — no judgment." **Steps 4–5:**
  - **Step 4 — Do a practice interview:** `Act as a hiring manager interviewing me for a retail position.` — hint: swap **retail** for your job. When it's done, ask: "How did I do? What should I improve?"
  - **Step 5 — Follow up like a pro:** `Write a short thank-you message I can send after my interview for [job title] at [company].` — hint: send it the same day — almost nobody does, and it gets remembered.
  `.more-label` + bonus: `Ask me the 10 most common interview questions, one at a time. After each answer, tell me what was strong and how to make it better.` (no hint).

- [ ] **Step 3: Verify:** badges 1–5 across the two sections; aria-labels present on all new copy buttons.

- [ ] **Step 4: Commit:** `git add -A; git commit -m "feat: first job path (sections 4-5)"`

---

### Task 6: Sections 6–8 — Skills, Future, Life

**Files:** Modify: `index.html` (fill `#skills`, `#future`, `#life`)

- [ ] **Step 1: Fill `#skills`.** Book-open icon (`<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>`), h2 "Learn any skill", why: "A tutor that's available anytime, explains things your way, and never gets tired of questions." `.grid.grid-2`, 5 cards:
1. `Create a 30-day plan to learn Excel and prepare for an office job.` — hint: swap **Excel** for coding, design, marketing, public speaking — anything.
2. `Teach me the basics of [skill] in simple steps, and give me one small practice task I can do today.` — hint: starting today beats starting perfectly.
3. `I have 30 minutes a day and a phone. What free resources can I use to learn [skill], and in what order?` — hint: tell it what you actually have — phone, laptop, library computer.
4. `Quiz me on [topic] like a friendly tutor. Start easy, get harder, and explain anything I miss.` — hint: great before tests or certifications.
5. `I learn better by doing than reading. Give me a hands-on mini project to learn [skill] this week.` (no hint)

- [ ] **Step 2: Fill `#future`.** Target icon (`<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`), h2 "Build your future", why: "The more skills you build, the more opportunities you create. Use AI to turn curiosity into a plan." `.grid.grid-2`, 4 cards:
1. `Help me set 3 goals for the next 6 months — one for money, one for learning, one for myself. Make each specific and realistic, then break them into weekly steps.` (no hint)
2. `I keep putting off [thing]. Make me a simple plan to get it done this week, and make the first step so small I can do it in 10 minutes.` — hint: name the real thing — the form, the call, the application.
3. `Create a simple Sunday check-in template I can reuse every week: top 3 priorities, appointments, money check, and one thing just for me.` (no hint)
4. `I was just offered [a job / a program / an apartment]. What questions should I ask before saying yes, and what red flags should I watch for?` — hint: use this before signing anything. Always.

- [ ] **Step 3: Fill `#life`.** Home icon (`<path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-2a2 2 0 0 0-4 0v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`), h2 "Life skills", why: "Getting your own place, managing money, feeding yourself — AI can walk you through all of it, step by step." `.grid.grid-2`, 5 cards:
1. `I earn $2,000 per month. Help me build a realistic budget.` — hint: use your real number — even if it's from a part-time job.
2. `I'm looking for my first apartment in [your city]. Make a checklist: what to ask, what documents I need, what "first, last, and deposit" means, and rental scams to avoid.` — hint: your city. Never pay anyone before seeing the place.
3. `Explain credit like I'm 18: how to build a credit score safely from zero, and the mistakes that hurt people my age most.` (no hint)
4. `Plan 7 days of cheap, healthy meals for about $[50], with one grocery list. I only have a microwave and a stovetop.` — hint: your real budget and your real kitchen.
5. `What paperwork and insurance do I actually need at 18 — health insurance, renters insurance, ID documents? Explain each in plain words.` — hint: ask follow-ups about your state — rules differ.

- [ ] **Step 4: Verify:** total prompt cards on page = **33** (mentor 6, careers 3, path 3, job 4, interviews 3, skills 5, future 4, life 5). Check: `(Select-String -Path index.html -Pattern 'class="card prompt-card"' -AllMatches).Matches.Count` → 33. No empty sections remain except `#staysmart` and footer.

- [ ] **Step 5: Commit:** `git add -A; git commit -m "feat: skills, future, and life sections"`

---

### Task 7: Stay Smart + footer

**Files:** Modify: `index.html` (fill `#staysmart`, `.footer`)

- [ ] **Step 1: Fill `#staysmart`.** Shield icon (`<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>`), h2 "Stay smart", why: "AI is a powerful helper — these four rules keep you in control." `.grid.grid-2`, 4 plain cards (h3 + p, no copy buttons):
1. **Double-check what matters.** Dates, costs, requirements, anything legal or medical — verify with an official source before acting on it.
2. **Protect your identity.** Never share your Social Security number, bank details, passwords, or photos of your documents with any chatbot. Ever.
3. **AI + real people.** Counselors, caseworkers, and mentors can do things AI can't. Use AI to prepare for those conversations — not to replace them.
4. **You're in charge.** AI suggests; you decide. If an answer feels wrong, ask again — or ask a person you trust.

- [ ] **Step 2: Fill footer:** centered, top border; `<p class="accent">you've got this</p>`, then `<p>Every tool linked on this page has a free version. This page collects nothing and tracks nothing — it's just yours.</p>`.

- [ ] **Step 3: Verify:** Stay Smart cards have no copy buttons; footer accent renders in Caveat; tab order reaches footer cleanly.

- [ ] **Step 4: Commit:** `git add -A; git commit -m "feat: stay smart section and footer"`

---

### Task 8: `app.js` — copy, scroll-spy, reveal

**Files:**
- Create: `app.js`
- Modify: `index.html` (confirm `<script src="app.js" defer></script>` in head; add `<div class="sr-only" aria-live="polite" id="copy-status"></div>` after skip link)
- Modify: `styles.css` (append `.sr-only` + reveal styles)

- [ ] **Step 1: Write `app.js`:**

```js
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } finally { ta.remove(); }
}

const status = document.getElementById('copy-status');
document.querySelectorAll('.prompt-card').forEach(card => {
  const btn = card.querySelector('.copy-btn');
  if (!btn) return;
  const original = btn.innerHTML;
  let timer;
  btn.addEventListener('click', async () => {
    const text = card.querySelector('.prompt').textContent.trim();
    try { await navigator.clipboard.writeText(text); }
    catch { fallbackCopy(text); }
    btn.classList.add('copied');
    btn.innerHTML = CHECK + '<span>Copied!</span>';
    status.textContent = 'Prompt copied to clipboard';
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = original;
      status.textContent = '';
    }, 1800);
  });
});

const chips = [...document.querySelectorAll('.chipnav a')];
const byId = Object.fromEntries(chips.map(c => [c.getAttribute('href').slice(1), c]));
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const chip = byId[e.target.id];
    if (!chip) return;
    if (e.isIntersecting) {
      chips.forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      chip.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
  });
}, { rootMargin: '-20% 0px -70% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('main .card, main .path-step').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--d', (i % 6) * 40 + 'ms');
  });
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('shown'); reveal.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
}
```

- [ ] **Step 2: Append CSS:**

```css
.sr-only{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.reveal{opacity:0;transform:translateY(12px);transition:opacity .3s ease-out var(--d,0ms),transform .3s ease-out var(--d,0ms)}
.reveal.shown{opacity:1;transform:none}
```

- [ ] **Step 3: Verify in browser (browse skill):** click 3 copy buttons in different sections → each flips to green "Copied!" and back; paste shows exact prompt text (or at minimum the copied state asserts); scrolling moves the active chip; cards fade in once; with reduced-motion emulated, no animation and content fully visible.

- [ ] **Step 4: Commit:** `git add -A; git commit -m "feat: copy buttons, scroll-spy, reveal animations"`

---

### Task 9: README + meta polish

**Files:**
- Create: `README.md`
- Modify: `index.html` (head)

- [ ] **Step 1: Write `README.md`:**

```markdown
# AI for Your Future

A one-page toolkit of AI prompts for life after high school — careers, school,
first jobs, interviews, and independent living. Built as a take-home companion
for a talk to foster youth finishing high school. Everything linked is free.

**Live page:** enable GitHub Pages (below) and the site is served from this repo.

## Publish on GitHub Pages (3 steps)

1. Create a new repository on github.com (suggested name: `ai-for-your-future`).
2. Push this folder:
   ```
   git remote add origin https://github.com/YOUR-USERNAME/ai-for-your-future.git
   git push -u origin master
   ```
3. On GitHub: **Settings → Pages → Branch: `master`, folder `/ (root)` → Save.**
   Your page goes live in ~1 minute at
   `https://YOUR-USERNAME.github.io/ai-for-your-future/`

## Editing

Everything is plain HTML/CSS/JS — no build step. Prompts live in `index.html`
inside `<p class="prompt">` tags; edit text there and push.
```

- [ ] **Step 2: Head polish:** add `<meta property="og:title" content="AI for Your Future">`, `<meta property="og:description" content="Free AI prompts to plan careers, jobs, school, and independent life after high school.">`, `<meta property="og:type" content="website">`, `<html lang="en">` confirmed, `<meta name="theme-color" media="(prefers-color-scheme:dark)" content="#0F1119">` added alongside the light one.

- [ ] **Step 3: Commit:** `git add -A; git commit -m "docs: README with deploy steps; social meta tags"`

---

### Task 10: QA gate (spec checklist) + fixes

**Files:** any (fixes)

- [ ] **Step 1: Headless QA pass** (gstack `browse` skill against the local file or a local server):
  1. Screenshot 375px full page — no horizontal scroll, nothing clipped, chips scrollable.
  2. Screenshot 768px and 1440px — grids go 2/3-column, container centered.
  3. Click every `.copy-btn` (loop) — each enters `.copied` state; console shows no errors.
  4. Keyboard pass: Tab from top — skip link appears first, focus rings visible on chips/buttons/links.
  5. Dark-mode emulation screenshot — tokens flip, text readable, copy buttons legible.
  6. Reduced-motion emulation — no reveal animation, all content visible.
  7. Click every nav chip — section lands below sticky bar (scroll-margin works).
- [ ] **Step 2: Fix anything found, re-run the failing check.**
- [ ] **Step 3: Contrast spot-check** (compute or eyeball against spec table): body `#1E293B` on `#FFFBEB`; button white on `#B45309`; dark body `#F1F5F9` on `#0F1119`; dark button `#1A1D2A` on `#FBBF24`; muted `#64748B` on `#FFFBEB` (≥4.5:1 at its sizes). All must pass.
- [ ] **Step 4: Commit:** `git add -A; git commit -m "fix: QA pass fixes"` (or note "QA clean, no fixes").

---

### Task 11: Offer publish (user decision)

- [ ] **Step 1:** Check `gh auth status`. If authenticated, offer: create repo `ai-for-your-future` (public), push, enable Pages via `gh api`, and hand back the live URL tonight. If not authenticated or user prefers manual, point at README steps. **Do not publish without the user's explicit go-ahead** (outward-facing action).
