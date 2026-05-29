# AGENTS.md — TN Scholar Hub

## Project Overview

TN Scholar Hub is a scholarship information portal for Tamil Nadu students, built with TanStack Start. All scholarship data is hardcoded in component files. The site is deployed on Netlify.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS v4 |
| Language | TypeScript 5 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx        # Root layout: HTML shell, fonts, global meta tags
    index.tsx         # Homepage: hero, quick actions, scholarship highlights, dashboard, eligibility checker
    otr.tsx           # OTR Registration: step-by-step guide, fees, warnings, FAQs
    scholarships.tsx  # Scholarship listing: filterable by category, course, level
    aadhaar.tsx       # Aadhaar guidelines: EID usage, demographic mismatch prevention
    dashboard.tsx     # Student dashboard: OTR status, application tracking (demo data)
    contact.tsx       # Contact form, district offices, FAQs
  components/
    Navbar.tsx        # Sticky navigation with mobile hamburger menu
    Footer.tsx        # Footer with links and contact info
  styles.css          # Tailwind v4 import + custom gradient/animation CSS
  router.tsx          # Router factory using auto-generated routeTree.gen.ts
```

## Key Decisions

- **File-based routing**: TanStack Router auto-generates `routeTree.gen.ts` from `src/routes/`. Never hand-edit `routeTree.gen.ts`.
- **Path alias**: `@/` maps to `src/` via `tsconfig.json` + `vite-tsconfig-paths`.
- **Tailwind v4**: Uses `@import "tailwindcss"` — not the v3 `@tailwind` directives.
- **No database**: All scholarship data is hardcoded arrays in `scholarships.tsx`. For persistence, use `@netlify/database` with Drizzle ORM.
- **Demo dashboard**: `/dashboard` shows static sample data. Real auth (Netlify Identity) and DB can be added.

## Coding Conventions

- Each route file is self-contained with section components defined inline
- Shared layout components live in `src/components/`
- Primary green: `#0f6b47` (class `gradient-cta`), accent navy: `#1e3a5f`
- Custom CSS in `styles.css` only for gradients, animations, and non-Tailwind patterns
- Mobile-first responsive design using Tailwind breakpoints (`md:`, `lg:`)
- No comments unless the WHY is non-obvious

## Adding New Scholarships

Edit the `scholarships` array in `src/routes/scholarships.tsx`. Each entry requires:
- `id` (number), `name`, `org`, `amount` (number in ₹), `deadline` (ISO string)
- `category`: array of `'OC' | 'BC' | 'MBC' | 'SC' | 'ST'`
- `course`: array of course type strings
- `income` (number, annual limit in ₹)
- `level`: `'Central' | 'State'`
- `eligibility`, `documents`: string arrays
- `icon` (emoji), `color` (Tailwind `border-l-*` class), `description`

## Future Enhancements

- Netlify Identity for student authentication
- Netlify Database for real application tracking
- Tamil language support (i18n)
- Netlify Forms for contact form submission
- NSP API integration for live scholarship deadline sync
