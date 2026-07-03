# Memory — GSAP Animations & Layout Alignment

Last updated: 2026-07-03

## What was built

- **`src/components/ui/Reveal.tsx`** — GSAP + ScrollTrigger wrapper component. Accepts `direction`, `delay`, `duration`. Registers ScrollTrigger, uses `gsap.context()` for cleanup. Defaults to fade-up 30px with `power3.out`.
- **All 6 section components** updated to wrap text elements in `<Reveal>` with staggered delays:
  - Hero: 5 lines, 0.1s stagger
  - About: heading + body
  - Skills: heading + group headings (0.1s) + tag items (0.05s)
  - Projects: heading + cards (0.1s)
  - Experience: heading + entries (0.1s)
  - Contact: heading, paragraph, CTA, social, copyright (0.1s stagger)
- **`page.tsx`** — content sections wrapper changed from `max-w-4xl` to `max-w-6xl` (all sections now match hero width)
- **`About.tsx`** — paragraph enlarged to `text-lg max-w-3xl` (was `text-base max-w-2xl`)

## Decisions made

- **Animation structure**: `<Reveal>` wrapper component (not per-section hooks). Keeps GSAP code in one place, minimal diff on sections.
- **Animation style**: Subtle fade-up with `power3.out`, staggered by sibling order. Clean, not dramatic.
- **GSAP**: core + ScrollTrigger plugin. Scroll-triggered entrance animations (not time-based or hover).
- **Project key fix**: Used array index `i` instead of `project.title` because placeholder data has duplicate titles.
- **Section widths**: All sections now share `max-w-6xl` container (was `max-w-4xl` for content sections, `max-w-6xl` for hero).

## Problems solved

- **Duplicate key error** in Projects — three projects all used placeholder title "Project Name". Switched key to index.
- **GSAP + React 19 cleanup** — used `gsap.context()` with `return () => ctx.revert()` to prevent memory leaks on unmount.

## Current state

- All text elements fade up on scroll across all 6 sections
- Lint and build both pass clean
- `ui-registry.md` updated with new container width

## Next session starts with

Fill in real project data in `src/data/portfolio.ts` (currently all three projects show "Project Name" as placeholder).

## Open questions

None.

---

# Memory — Nav Smooth Transitions

Last updated: 2026-07-03

## What was built

- **`src/app/layout.tsx`** — added `scroll-smooth` class to `<html>` for native smooth scrolling on anchor link clicks
- **`src/components/ui/Navbar.tsx`** — mobile menu now animates in/out with GSAP (fade + slide -8px, `power3.out` on open, `power2.in` on close). Uses a `menuVisible` state so the DOM element persists during the closing animation and is removed only after animation completes.

## Decisions made

- **Smooth scroll**: native CSS (`scroll-smooth`) rather than a JS library. Zero overhead, works for all `<a href="#section">` clicks.
- **Mobile menu animation**: GSAP (already in project) over CSS transitions. Simpler control over the enter/exit lifecycle with `onComplete` callback.

## Current state

- All nav links (mobile + desktop) scroll smoothly to sections
- Mobile menu opens with fade+slide down, closes with fade+slide up and unmounts after animation
- Lint and build pass clean

## Next session starts with

Fill in real project data in `src/data/portfolio.ts` (currently all three projects show "Project Name" as placeholder).

## Open questions

None.
