# UI Registry

Last updated: 2026-07-03

## Baseline — Established 2026-07-03

### SectionHeading

File: `src/components/ui/SectionHeading.tsx`

| Property | Class |
|---|---|
| Label text | `text-accent text-sm font-medium tracking-widest uppercase` |
| Title text | `text-3xl font-bold tracking-tight sm:text-4xl` |
| Spacing below | `mb-12` |

### Tag

File: `src/components/ui/Tag.tsx`

| Property | Class |
|---|---|
| Border | `border-border` |
| Border radius | `rounded-full` |
| Text | `text-text-secondary text-xs font-medium` |
| Spacing | `px-3 py-1` |

### SocialLink

File: `src/components/ui/SocialLink.tsx`

| Property | Class |
|---|---|
| Text (idle) | `text-text-secondary` |
| Text (hover) | `hover:text-accent` |
| Hover transition | `transition-colors` |

### Project card

File: `src/components/sections/Projects.tsx`

| Property | Class |
|---|---|
| Background | `bg-surface` |
| Border | `border-border` |
| Border radius | `rounded-xl` |
| Hover state | `hover:border-accent/50` |
| Spacing | `p-6` |
| Hover transition | `transition-colors` |

### CTA button

File: `src/components/sections/Contact.tsx`

| Property | Class |
|---|---|
| Border | `border-accent` |
| Border radius | `rounded-full` |
| Text (idle) | `text-accent text-sm font-medium` |
| Background (hover) | `hover:bg-accent` |
| Text (hover) | `hover:text-black` |
| Spacing | `px-6 py-3` |
| Hover transition | `transition-colors` |

### Navbar

File: `src/components/ui/Navbar.tsx`

| Property | Class |
|---|---|
| Background | `bg-[#0a0a0a]/70 backdrop-blur-md` |
| Border | `border-border/50 border-b` |
| Position | `fixed top-0 right-0 left-0 z-50` |
| Logo text | `text-lg font-bold tracking-tight` |
| Nav link (idle) | `text-text-secondary text-sm` |
| Nav link (hover) | `hover:text-accent` |
| Nav link transition | `transition-colors` |
| Container | `max-w-6xl px-6 py-4 sm:px-8` |
| Mobile menu background | `bg-[#0a0a0a]` |
| Mobile menu border | `border-border/50 border-t` |
| Mobile menu animation | GSAP fade + slide (8px), 0.3s in / 0.2s out |

### Hero

File: `src/components/sections/Hero.tsx`

| Property | Class |
|---|---|
| Layout | `flex flex-col md:flex-row` |
| Min height | `min-h-[calc(100vh-5rem)]` |
| Heading | `text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight` |
| Tagline | `text-text-secondary text-xl sm:text-2xl` |
| CTA button | `border-accent rounded-full px-6 py-3 text-accent hover:bg-accent hover:text-black transition-colors` |
| Image placeholder bg | `bg-gradient-to-br from-accent-subtle to-accent/20 aspect-square w-72 sm:w-80 lg:w-96 rounded-3xl` |

### Section spacing

File: `src/app/page.tsx`

| Property | Class |
|---|---|
| Hero section max width | `max-w-6xl` |
| Content sections max width | `max-w-6xl` |
| Page padding | `px-6 sm:px-8` |
| Gap between sections | `mb-32` |

**Pattern notes:**
- Every section is wrapped in `<section className="mb-32">` for consistent vertical rhythm.
- All sections share the same `max-w-6xl` container width.
- Body background is `#0a0a0a` (hardcoded in globals.css, not a token).
- All text uses Geist Sans via `var(--font-geist-sans)`.
- Accent color is cyan (`#22d3ee`), used for labels, links, CTAs, and highlights.
- Hover interactions consistently use `transition-colors` for smooth state changes.
- Section labels are always uppercase, tracking-widest, text-accent, text-sm.
- Cards use `bg-surface` with `border-border` border and `rounded-xl`. On hover the border shifts to `border-accent/50`.
- CTAs use an outlined style (`border-accent` with `rounded-full`) that fills on hover.
