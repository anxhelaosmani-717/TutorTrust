# ADR-003: Block double bookings with a database exclusion constraint

**Status:** Accepted, 18.11.2026

## Context

Two students can request the same slot at the same moment. A check like "is this slot free?" followed by an insert in application code has a race between the two steps.

## Decision

The `sessions` table stores the time as a `tstzrange` and has:

```sql
EXCLUDE USING gist (tutor_id WITH =, during WITH &&)
  WHERE (status IN ('requested', 'confirmed'))
```

PostgreSQL itself rejects a second active session for the same tutor with an overlapping range. The Booking module catches the error and returns "slot no longer available".

## Consequences

- Needs the `btree_gist` extension.
- Cancelled and declined sessions don't block the slot, so it can be offered again.
- We tried it manually: inserting 14:00–15:00 and then 14:30–15:30 for the same tutor fails with `sessions_tutor_id_during_excl`. The 50-request concurrency test (CT-01) comes in Sprint 2.
- Student-side overlap (one student booking two tutors at the same time) is not covered yet.
