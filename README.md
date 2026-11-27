# TutorTrust

Verified peer tutoring with a manipulation-resistant reputation system.

Students book sessions with peers who already passed the same course with a good grade. Tutors are approved by an admin per course, reviews only come from completed sessions, and tutors are ranked with a published weighted formula instead of a plain average.

Software Engineering, Fall 2026.

## Status

| Sprint | Weeks | State |
|---|---|---|
| Sprint 0 | 1 | Done: repo, CI, ADRs, DB schema, ranking prototype, login skeleton |
| Sprint 1 | 2–3 | In progress: registration and roles (US-01), tutor courses (US-02) |

## Stack

React + Vite, Node.js + Express, PostgreSQL, TypeScript everywhere, Jest, GitHub Actions, Docker Compose.

## Run it locally

```bash
docker compose up -d

cd server
cp .env.example .env
npm install
npm run dev

cd ../web
npm install
npm run dev
```

API runs on `http://localhost:4000`, the web app on `http://localhost:5173`.

Tests:

```bash
cd server && npm test
```

## Structure

```
server/
  migrations/        SQL schema
  src/modules/       identity, reputation (more coming)
  tests/
web/
  src/pages/         Auth, Dashboard
docs/adr/            architecture decisions
```

## Team

| Name | Focus |
|---|---|
| Anxhela Osmani | Backend: API, booking and reputation |
| Ajvi Dylgjeri | Frontend: pages, search, booking flow, admin panel |
