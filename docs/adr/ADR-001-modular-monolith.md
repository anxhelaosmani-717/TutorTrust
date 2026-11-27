# ADR-001: Modular monolith with one PostgreSQL database

**Status:** Accepted, 15.11.2026

## Context

We are two people working part-time. The domain has clear parts (identity, courses, booking, reviews, moderation, audit), but they all share the same data and nothing needs to scale separately.

## Decision

One Node.js/Express API, split into modules under `server/src/modules`. Modules only call each other through exported functions, never by reaching into another module's tables directly. One PostgreSQL database for everything.

## Consequences

- One thing to run, test and deploy with Docker Compose.
- Module boundaries depend on discipline, not on the network. We check this in code review.
- If one module really needs to be split out later, the boundary is already there.
