# TN Scholar Hub

**TN Scholar Hub** (`tnscholarhub.in`) is a centralized scholarship portal for Tamil Nadu students, providing a single-window platform to complete One-Time Registration (OTR) and apply for government scholarships across all student categories (OC, BC, MBC, SC, ST).

## Key Technologies

- **Framework**: TanStack Start (React 19, file-based routing)
- **Styling**: Tailwind CSS v4
- **Build**: Vite + Netlify Vite Plugin
- **Language**: TypeScript
- **Deployment**: Netlify

## Pages

| Route | Description |
|---|---|
| `/` | Homepage with hero, scholarship highlights, impact dashboard, eligibility checker |
| `/otr` | One-Time Registration guide with step-by-step instructions, fees, and warnings |
| `/scholarships` | Filterable scholarship listing (by category, course, central/state) |
| `/aadhaar` | Aadhaar guidelines, EID info, demographic mismatch prevention |
| `/dashboard` | Student dashboard with OTR status, application tracking, notifications |
| `/contact` | Helpdesk contact form, district offices, FAQs |

## Running Locally

```bash
npm install
npm run dev          # starts on http://localhost:3000
```

Or with Netlify CLI for full platform emulation:

```bash
netlify dev          # starts on http://localhost:8888
```
