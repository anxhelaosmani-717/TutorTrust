# ADR-002: Recency-weighted Bayesian average for ranking

**Status:** Proposed (prototype done, parameters can still change), 20.11.2026

## Context

A simple average lets a tutor with one 5-star review beat a tutor with 30 good reviews. We also want recent reviews to count more than reviews from two years ago.

## Decision

```
score = (C * m + Σ wᵢ · rᵢ) / (C + Σ wᵢ)
wᵢ    = max(w_min, 0.5 ^ (ageᵢ / H))
```

| Parameter | Meaning | v1 value |
|---|---|---|
| m | prior mean | 3.5 |
| C | prior weight (how many "virtual" reviews) | 5 |
| H | half-life in days | 180 |
| w_min | lowest weight an old review can have | 0.3 |

Flagged reviews are skipped until an admin decides on them. The formula lives in `server/src/modules/reputation/score.ts` and the parameters are versioned as `SCORE_V1`.

## Why w_min

Without a floor, a tutor whose 20+ reviews are all old drifts back toward the prior (3.5), and a newcomer with two fresh 5-star reviews could rank above them. That breaks NFR-04. With w_min = 0.3 the test case in `score.test.ts` passes.

## Open questions

- Is 180 days the right half-life for one semester-based university? Maybe 120.
- Should C depend on how many reviews the course has on average?
