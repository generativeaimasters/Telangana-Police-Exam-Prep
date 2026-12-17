# Telangana Police Exam Prep

A practice app for Telangana Police SI and Constable aspirants: subject-wise quizzes with
instant explanations, timed mock tests and a progress tracker. It runs entirely in the
browser, with no sign-up and no server-side data.

> This is an independent demo project. It is not affiliated with the Telangana State Level
> Police Recruitment Board or any government body. The questions are sample practice items,
> not taken from official papers.

## Features

- **Subject practice**: 6 subjects, 48 questions. Each answer is checked immediately and
  explained.
- **Timed mock test**: 30 random questions (5 per subject) in 30 minutes. The test submits
  itself when time runs out, and you get a subject-wise score report.
- **Answer review**: every question shows your answer, the correct answer and why.
- **Progress tracking**: attempts are saved in `localStorage` and summarized as tests
  taken, average score, best mock score and best score per subject.
- **Accessible UI**: keyboard-friendly radio options, focus moves to each new question,
  timer and feedback exposed to screen readers, and reduced-motion support.

### Subjects

| Subject | Topics |
| --- | --- |
| Telangana History & Culture | Kakatiyas, Qutb Shahis, 1948 integration, symbols, festivals |
| Indian Polity | Fundamental Rights, key Articles, amendments, constitutional offices |
| General Science | Everyday physics, chemistry and biology |
| Arithmetic | Percentages, averages, interest, ratios, time and work, speed |
| Reasoning | Series, coding-decoding, directions, blood relations, ranking |
| English | Synonyms, antonyms, spelling, prepositions, voice, idioms |

## How it works

```mermaid
flowchart LR
    Bank["Question bank<br/>src/lib/questions.ts"] --> Pages["Next.js pages<br/>(prerendered)"]
    Pages --> Quiz["Quiz component<br/>practice / mock"]
    Quiz --> Logic["Quiz logic<br/>shuffle, mock builder, scoring"]
    Quiz --> Store["Progress store<br/>localStorage"]
    Store --> Stats["Home stats and<br/>Progress page"]
```

- Pages are prerendered at build time. The practice routes come from
  `generateStaticParams`, one per subject.
- `Quiz` is a client component with three states: intro, running and finished. The mock
  timer counts down from a fixed deadline, so it stays correct when the tab is in the
  background.
- Scoring and mock-test selection are pure functions in `src/lib/quiz.ts`, covered by unit
  tests.
- Progress is read with `useSyncExternalStore`, so every view updates as soon as an attempt
  is saved, including in other tabs.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components) with React 19
- TypeScript
- Tailwind CSS 4
- Vitest for unit tests
- ESLint (`eslint-config-next`)

## Getting started

Requires Node.js 22.12 or newer (the test runner needs it; the app itself runs on 20.9+).

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm test` | Run the unit tests |
| `npm run lint` | Lint the project |
| `npm run typecheck` | Generate route types and run the TypeScript compiler |

## Project structure

```
src/
├── app/
│   ├── page.tsx                  # Home: hero, stats, subjects
│   ├── practice/[subject]/       # Practice set for one subject
│   ├── mock-test/                # Timed mixed test
│   ├── progress/                 # Attempt history and best scores
│   └── not-found.tsx
├── components/
│   ├── quiz.tsx                  # Quiz flow (intro, questions, timer)
│   ├── quiz-results.tsx          # Score, subject breakdown, answer review
│   ├── progress-stats.tsx
│   ├── progress-history.tsx
│   ├── site-header.tsx
│   └── site-footer.tsx
└── lib/
    ├── questions.ts              # Question bank
    ├── subjects.ts
    ├── quiz.ts                   # Shuffle, mock builder, scoring, formatting
    ├── progress-store.ts         # localStorage-backed attempt store
    └── types.ts
```

## Adding questions

Add an entry to `QUESTIONS` in `src/lib/questions.ts`:

```ts
{
  id: "sci-9",                     // unique
  subject: "science",
  text: "Which planet is known as the Red Planet?",
  options: ["Venus", "Mars", "Jupiter", "Mercury"],
  answer: "Mars",                  // must match one option exactly
  explanation: "Iron oxide on its surface gives Mars its reddish colour.",
}
```

`npm test` checks that every question has four distinct options, exactly one matching
answer and a unique id.

## Roadmap ideas

- Telugu language option for questions and UI
- Larger question bank with previous-year-style papers
- Optional accounts to sync progress across devices
- Negative marking setting for mock tests
