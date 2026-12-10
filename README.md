# Expense Tracker

A responsive expense tracker built with React, Vite, and CSS Modules. Add, edit, delete, search, and filter expenses, attach a PDF or image invoice, and open saved invoices from an expense. Data is saved in the browser's local storage.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite to use the app.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

Run Lighthouse against `npm run preview` after building, rather than the Vite development server. The development server includes unminified React and hot-reload tooling that are not shipped.

## Project structure

```text
src/
├── components/
│   ├── ExpenseCard/
│   ├── Header/
│   └── SearchBar/
├── expenseform/
├── expenseheader/
├── expenselist/
├── pages/
│   └── Home/
├── App.jsx
├── index.css
└── main.jsx
```

Component-specific styles use CSS Modules. `src/index.css` contains only the global reset, design tokens, and base page styles.

## Crawler and agent discovery

The static files in `public/robots.txt` and `public/llms.txt` provide crawler guidance and a concise Markdown summary. The ARD manifest at `public/.well-known/ard.json` is intentionally empty until the app exposes agentic resources; a matching legacy `ai-catalog.json` is kept for older crawlers.

## Data

Expenses and invoice attachments (PDF or image files up to 2 MB each) are stored in the browser under the `expense-tracker-expenses` local-storage key. Clearing browser storage removes saved entries.
