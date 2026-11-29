# Micro Lessons

Paste any paragraph, article excerpt, or note and get a clean 3-step study card: key idea, plain-English rewrite, and a quick self-check question.

This MVP is a React + Vite app that runs fully in the browser. It uses a deterministic local lesson generator, so the core feature works end-to-end without external APIs or secrets.

## Architecture

```mermaid
flowchart TD
  A[User pastes messy text] --> B[React App]
  B --> C[Lesson Generator]
  C --> D[Summary extractor]
  C --> E[Plain-English rewrite builder]
  C --> F[Quiz question generator]
  D --> G[Lesson Card]
  E --> G
  F --> G
  G --> H[Local component state]
  H --> I[Recent lessons list]
```

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the URL shown by Vite, usually <http://localhost:5173>.

## Build

```bash
npm run build
npm run preview
```

## Test

```bash
npm test
```

## Environment variables

Copy `.env.example` to `.env` if you want to customize optional values.

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_APP_TITLE` | No | Browser app title text used by Vite client code if extended. Defaults to `Micro Lessons`. |

## Core data model

```ts
type Lesson = {
  id: string;
  sourceText: string;
  summary: string;
  rewrite: string;
  question: string;
  createdAt: string;
};
```

## Notes

The lesson generator is intentionally local and transparent for an MVP. It scores sentences by useful learning signals, extracts a key idea, simplifies dense wording, and creates a recall question from the generated summary.
