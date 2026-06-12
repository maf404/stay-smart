# AI for Your Future — Design Spec

**Date:** 2026-06-11
**Deadline:** Live on GitHub Pages by 2026-06-12 (talk day)
**Status:** Approved by user (structure, content plan, visual direction, deploy plan)

## Purpose

A single-page resource site for foster youth finishing high school, companion to a live talk. It serves two audiences in one artifact:

1. **The presenter (during the talk):** copies prompts from the page to run live demos — explore a career, find a real job posting, build a resume, write an application email, practice an interview.
2. **The audience (after the talk):** teens revisit the page on their phones and copy prompts into a free AI assistant (ChatGPT, Claude, or Gemini) to do the same things for themselves.

Tone: warm, hopeful, respectful. They are capable young adults starting their next chapter — never corporate, never childish.

## Constraints

- Must deploy on GitHub Pages with zero build step: plain HTML/CSS/JS only, no frameworks, no dependencies.
- Mobile-first: the audience will mostly use cheap phones. Must be fully usable at 375px wide.
- Every prompt must be copyable in one tap.
- Page must be in English (matches the talk slides).
- Done and QA'd today; published tomorrow morning at the latest.

## Page structure (single page, top to bottom)

### 1. Hero
- H1: **AI for Your Future**
- Subtitle: free AI tools and ready-to-use prompts to plan what comes after high school — no sign-up, no cost, yours to keep.
- Primary CTA scrolls to Getting Started. Secondary text link jumps to the topic menu.
- Small handwritten-style accent line (Caveat font) for encouragement, e.g. "your next chapter starts here."

### 2. Getting Started strip
- Three free tools as cards with official links: ChatGPT (chatgpt.com), Claude (claude.ai), Gemini (gemini.google.com). Each card: name, one-line description, "Free" badge, external-link icon.
- Four rules for good prompts, as compact cards: (1) Be specific. (2) Tell it about you — your situation, your city, your goals. (3) Ask follow-up questions; the first answer is a starting point. (4) Double-check important facts — dates, money, requirements.

### 3. Eight topic sections (mapped to talk slides 8–15)

| # | Section title | Slide | Format |
|---|---------------|-------|--------|
| 1 | Your 24/7 Mentor | 8 | Prompt cards |
| 2 | Discover Careers | 9 | **Career Discovery Path** (steps 1–2) |
| 3 | Plan Your Path | 10 | **Career Discovery Path** (steps 3–4) |
| 4 | Get Job-Ready | 11 | **First Job Path** (steps 1–3) |
| 5 | Practice Interviews | 12 | **First Job Path** (steps 4–5) |
| 6 | Learn Any Skill | 13 | Prompt cards |
| 7 | Build Your Future | 14 | Prompt cards |
| 8 | Life Skills | 15 | Prompt cards |

Every section has: Lucide icon, title, one-line "why this matters," then its prompt cards.

**Prompt card anatomy:**
- The prompt text (quote-styled, distinct background tint).
- **Copy button** (≥44px target) with copy icon → on success swaps to check icon + "Copied!" for ~1.8s, announced via `aria-live="polite"`.
- A one-line *Make it yours* hint stating exactly what to swap (city, interest, salary, job type).

**Content volume:** each plain section contains the original slide prompt plus 3–5 new prompts (4–6 cards total). All new prompts written for this audience: no work history assumed, no family safety net assumed, age 17–19, US context. Slide prompts are preserved verbatim where given (e.g. "I earn $2,000 per month. Help me build a realistic budget.").

**Paths (the live-demo scripts):** two numbered, visually connected sequences that double as guided journeys:
- **Career Discovery Path** spanning sections 2–3: ① interests → career matches, ② pick one career → day-in-the-life + salary reality check, ③ full roadmap after high school (training, certifications, community college, scholarships), ④ find local/online programs and entry-level openings.
- **First Job Path** spanning sections 4–5: ① find real job openings near you, ② resume with no work experience (volunteer/school experience), ③ application email / cover letter, ④ mock interview role-play, ⑤ thank-you note + follow-up.
- Each step is a prompt card with a step number badge and a short connector label ("then →"). Steps work standalone too.
- Path sections may additionally include 1–2 bonus prompt cards under a small "More to try" label, after the path steps.

### 4. Stay Smart section
Four cards, equal visual weight to the topics — this matters for this audience:
1. **Double-check what matters.** Verify dates, costs, requirements, and anything legal or medical with an official source.
2. **Protect your identity.** Never share your Social Security number, bank details, passwords, or photos of documents with any chatbot.
3. **AI + real people.** Counselors, caseworkers, and mentors can do things AI can't. Use AI to prepare for those conversations, not replace them.
4. **You're in charge.** AI suggests; you decide. If an answer feels wrong, ask again or ask a person.

### 5. Footer
Short encouragement line (Caveat accent), "All tools linked here have free versions," and nothing else. No tracking, no analytics, no cookies.

### Navigation
Sticky top bar: site title (scrolls to top) + horizontally scrollable chip menu (8 topics + Stay Smart) with edge-fade mask on mobile. Scroll-spy (IntersectionObserver) highlights the active chip and keeps it scrolled into view. Anchor targets use `scroll-margin-top` to clear the bar. A skip-to-content link is the first focusable element.

## Visual design

**Theme: "Sunrise."** Warm, optimistic, projector-friendly light theme; automatic dark variant via `prefers-color-scheme` (no manual toggle).

### Tokens (CSS custom properties)

| Token | Light | Dark |
|-------|-------|------|
| `--bg` | `#FFFBEB` (warm cream) | `#0F1119` |
| `--surface` | `#FFFFFF` | `#1A1D2A` |
| `--text` | `#1E293B` | `#F1F5F9` |
| `--text-strong` | `#0F172A` | `#FFFFFF` |
| `--muted` | `#64748B` | `#94A3B8` |
| `--primary` | `#B45309` (amber-700) | `#FBBF24` |
| `--primary-hover` | `#92400E` | `#F59E0B` |
| `--on-primary` | `#FFFFFF` | `#1A1D2A` |
| `--indigo` | `#312E81` | `#A5B4FC` |
| `--prompt-tint` | `#FFF7E0` (amber-50ish) | `#23202E` |
| `--border` | `#F0E4CC` | `rgba(255,255,255,0.10)` |

Contrast rules: body text pairs ≥4.5:1, large headings and UI glyphs ≥3:1, verified in both themes. Amber `#D97706` may appear only as large decorative text/icons, never small body text. Copy buttons use `--primary` background + `--on-primary` text (≥4.5:1 both themes).

### Typography
- **Plus Jakarta Sans** (Google Fonts, weights 400/600/700/800, `display=swap`, preconnect) for everything.
- **Caveat** (600) only for short encouragement accents (hero, footer, at most 3 places).
- Base 16px; body line-height 1.6; H1 `clamp(2.25rem, 6vw, 3.5rem)` w800; H2 `clamp(1.5rem, 3.5vw, 2rem)` w700; prompt text 1rem w500.
- Line length capped ~70ch; content max-width ~1100px with responsive gutters.

### Iconography & effects
- Inline Lucide SVGs (stroke 2, `currentColor`): compass, briefcase, map, file-text, mic, book-open, target, home, shield, copy, check, external-link, sparkles. No emoji as icons anywhere.
- 16px card radius, soft layered shadows on light / borders on dark, 4/8px spacing scale, section padding 64–96px.
- Motion: reveal-on-scroll (opacity + 12px translate, 300ms ease-out, 40ms stagger) and button feedback (scale 0.97 on press). All motion disabled under `prefers-reduced-motion: reduce`. Only transform/opacity animated.

## Files

```
index.html      — all content, semantic landmarks (header/nav/main/section/footer)
styles.css      — tokens, layout, components, dark variant, reduced-motion
app.js          — copy buttons, scroll-spy, reveal-on-scroll (~100 lines, no deps)
favicon.svg     — simple sunrise mark in theme colors
README.md       — what this is + exact GitHub Pages deploy steps
.nojekyll       — disable Jekyll processing on Pages
```

## Behavior details

- **Copy:** `navigator.clipboard.writeText()` in try/catch; on failure fall back to hidden-textarea + `document.execCommand('copy')`. (Clipboard API requires secure context — GitHub Pages is HTTPS, and the fallback covers `file://` testing.) Prompt text read from the card's text node, not a duplicated `data-` attribute, so content can't drift.
- **Scroll-spy:** one IntersectionObserver over sections, `rootMargin` tuned so the chip flips near the section top.
- **No state, no storage, no network calls** beyond Google Fonts. Page works offline after first load.

## Accessibility checklist (gate for done)

- Skip link; logical heading order h1→h2→h3; landmarks.
- Every interactive element keyboard-reachable with visible `:focus-visible` ring (2px).
- Copy buttons: `aria-label` includes the section/prompt context; result announced via `aria-live`.
- Touch targets ≥44×44px; chip menu items included.
- External links: visible icon + `rel="noopener"`.
- Both themes pass the contrast rules above.

## Deploy plan (README content)

1. Create a new GitHub repo (suggested name: `ai-for-your-future`).
2. `git remote add origin … && git push -u origin main`.
3. Repo Settings → Pages → Source: `main` branch, root. URL: `https://<user>.github.io/ai-for-your-future/`.
Alternative offered: if `gh` CLI is authenticated, create + push + enable Pages today so the live URL can be tested tonight.

## QA plan (before handoff)

Headless-browser pass (gstack `browse` skill): load locally; screenshot at 375 / 768 / 1440; click every copy button and assert the "Copied!" state; keyboard-tab pass over nav + first section; dark-mode emulation screenshot; reduced-motion sanity check; verify no horizontal scroll at 375px; verify all anchor links land correctly under the sticky bar.

## Out of scope (deliberate)

- Spanish translation (possible follow-up after the talk).
- Manual dark-mode toggle, analytics, service worker, multi-page structure, print stylesheet.
- "Open in ChatGPT/Claude" prefill deep links — copy buttons are the reliable path for a live demo; prefill links can be added later as progressive enhancement.
