export interface RatedReview {
  rating: number;
  createdAt: Date;
  flagged?: boolean;
}

export interface ScoreParams {
  priorMean: number;
  priorWeight: number;
  halfLifeDays: number;
  minWeight: number;
}

export const SCORE_V1: ScoreParams = {
  priorMean: 3.5,
  priorWeight: 5,
  halfLifeDays: 180,
  minWeight: 0.3,
};

const DAY = 24 * 60 * 60 * 1000;

export function recencyWeight(createdAt: Date, now: Date, p: ScoreParams = SCORE_V1) {
  const ageDays = Math.max(0, (now.getTime() - createdAt.getTime()) / DAY);
  return Math.max(p.minWeight, Math.pow(0.5, ageDays / p.halfLifeDays));
}

export function tutorScore(reviews: RatedReview[], now = new Date(), p: ScoreParams = SCORE_V1) {
  let weighted = 0;
  let totalWeight = 0;

  for (const r of reviews) {
    if (r.flagged) continue;
    const w = recencyWeight(r.createdAt, now, p);
    weighted += w * r.rating;
    totalWeight += w;
  }

  const score = (p.priorWeight * p.priorMean + weighted) / (p.priorWeight + totalWeight);
  return Math.round(score * 100) / 100;
}
