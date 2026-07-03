<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Portfolio — Agent Guide

## Stack

- **Next.js 16** (app router) + **React 19** + **TypeScript 5**
- **Tailwind CSS v4** — CSS-first config: use `@import "tailwindcss"` and `@theme` blocks. No `tailwind.config.*` file.
- **ESLint 9** with `eslint-config-next` (flat config in `eslint.config.mjs`)

## Commands

| Action | Command |
|--------|---------|
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Start prod | `npm start` |

No test framework is configured — `npm run lint` is the only verification step.

## Paths & Structure

- `@/*` maps to `./src/*` (set in `tsconfig.json`)
- All app routes live under `src/app/` (App Router)
- `globals.css` at `src/app/globals.css` is the global stylesheet
- Layout in `src/app/layout.tsx`, page in `src/app/page.tsx`
- No `.env` files, no CI, no monorepo

## OpenCode

- Skills in `.agents/skills/`: architect, ai-sdk, imprint, recover, remember, review
- `CLAUDE.md` delegates here via `@AGENTS.md`
