# TRIQI Education — Find your path 🧭

> **ضايع؟ حائر؟ TRIQI يهديك الطريق** · Lost? Confused? TRIQI guides you.
> Find your path. Own your future. · Made in Morocco 🇲🇦
> Instagram: [@triqi_education](https://www.instagram.com/triqi_education)

A trilingual (العربية / Français / English) academic-guidance web app built with **Next.js** for **TRIQI Education**. It runs a RIASEC interests test, visualizes the results, and recommends matching fields, institutions, admission requirements and previous-year thresholds — with a downloadable personalized PDF report.

**Brand:** deep navy `#243C56` + gold `#DDB448`, hexagon-compass logo, Poppins display / Inter body.

## Features

- 🧭 **RIASEC test** — 36 statements (6 per dimension) on a 1–5 scale.
- 📊 **Clear results** — radar + bar charts and a per-dimension personal analysis.
- 🎯 **Suggested fields** — specializations ranked by how well they match your Holland code.
- 🏛️ **Institutions** — schools & universities offering the recommended fields.
- 📋 **Admission requirements** — required average, competition (مباراة) and conditions per institution.
- 📈 **Previous-year thresholds** (العتبات) — to help students form an early idea.
- 📄 **Personalized PDF report** — downloadable, renders Arabic/RTL faithfully.
- 🌍 **Trilingual + RTL** — AR (RTL) / FR / EN, switchable live, preference persisted.

> All institutions, requirements and thresholds are **fictional sample data** for demonstration. Replace the files in `src/lib/data/` with real data for your country/system.

## Tech stack

- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS (Intelcia brand palette + gradients, Inter font)
- Recharts (radar & bar charts)
- jsPDF + html2canvas (client-side PDF export)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build && npm start   # production build
```

## Project structure

```
src/
  app/
    layout.tsx          # root layout, providers, header/footer, Inter font
    page.tsx            # landing + six-dimension showcase
    test/page.tsx       # the RIASEC questionnaire
    results/page.tsx    # scores, charts, fields, institutions, PDF export
  components/           # Header, Footer, ResultsCharts
  lib/
    i18n/               # translations + language context (AR/FR/EN, RTL)
    data/               # riasec types, questions, specializations, institutions
    scoring.ts          # score + Holland code + specialization matching
    store.ts            # persist answers between pages
    pdf.ts              # DOM → PDF export
```

## Customizing the data

- `src/lib/data/questions.ts` — add/adjust the questionnaire.
- `src/lib/data/specializations.ts` — fields and their Holland codes.
- `src/lib/data/institutions.ts` — institutions, requirements and thresholds.
- `src/lib/data/riasec.ts` — the six dimensions (names, colors, descriptions).
