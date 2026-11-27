import { tutorScore, RatedReview } from "../src/modules/reputation/score";

const now = new Date("2026-11-25T12:00:00Z");
const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000);

function many(count: number, ratings: number[], age = 10): RatedReview[] {
  return Array.from({ length: count }, (_, i) => ({
    rating: ratings[i % ratings.length],
    createdAt: daysAgo(age),
  }));
}

describe("tutorScore", () => {
  test("no reviews falls back to the prior", () => {
    expect(tutorScore([], now)).toBe(3.5);
  });

  test("one lucky 5-star does not beat a long good record", () => {
    const lucky = tutorScore([{ rating: 5, createdAt: daysAgo(1) }], now);
    const steady = tutorScore(many(30, [5, 5, 4, 5, 4]), now);
    expect(steady).toBeGreaterThan(lucky);
  });

  test("more recent ratings score higher", () => {
    const fresh = tutorScore(many(10, [5, 4], 5), now);
    const old = tutorScore(many(10, [5, 4], 400), now);
    expect(fresh).toBeGreaterThan(old);
  });

  test("under 3 reviews never outranks 20+ old reviews averaging 4.5", () => {
    const newcomer = tutorScore(many(2, [5], 0), now);
    const veteran = tutorScore(many(20, [5, 4], 900), now);
    expect(veteran).toBeGreaterThan(newcomer);
  });

  test("flagged reviews are left out", () => {
    const reviews: RatedReview[] = [
      ...many(5, [3]),
      ...Array.from({ length: 5 }, () => ({ rating: 5, createdAt: daysAgo(1), flagged: true })),
    ];
    expect(tutorScore(reviews, now)).toBe(tutorScore(many(5, [3]), now));
  });
});
