import { RiasecCode, RIASEC_ORDER } from "./data/riasec";
import { QUESTIONS } from "./data/questions";
import { SPECIALIZATIONS, Specialization } from "./data/specializations";

export type Answers = Record<number, number>; // questionId -> 1..5

export interface Scores {
  raw: Record<RiasecCode, number>; // summed raw score per type
  percent: Record<RiasecCode, number>; // 0..100
  ranked: RiasecCode[]; // types sorted desc by score
  hollandCode: string; // top-3 letters, e.g. "IRC"
}

const QUESTIONS_PER_TYPE = QUESTIONS.reduce<Record<string, number>>((acc, q) => {
  acc[q.code] = (acc[q.code] ?? 0) + 1;
  return acc;
}, {});

export function computeScores(answers: Answers): Scores {
  const raw: Record<RiasecCode, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  for (const q of QUESTIONS) {
    raw[q.code] += answers[q.id] ?? 0;
  }

  const percent: Record<RiasecCode, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  for (const code of RIASEC_ORDER) {
    const max = (QUESTIONS_PER_TYPE[code] ?? 1) * 5;
    percent[code] = Math.round((raw[code] / max) * 100);
  }

  const ranked = [...RIASEC_ORDER].sort((a, b) => raw[b] - raw[a]);
  const hollandCode = ranked.slice(0, 3).join("");

  return { raw, percent, ranked, hollandCode };
}

export interface SpecMatch {
  spec: Specialization;
  score: number; // 0..100 match
}

// Weight the user's top ranks; match a specialization's Holland code against them.
export function matchSpecializations(scores: Scores, limit = 6): SpecMatch[] {
  // Rank weight: position 0 -> 6, 1 -> 5, ... (higher = stronger interest)
  const rankWeight: Record<RiasecCode, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  scores.ranked.forEach((code, idx) => {
    rankWeight[code] = RIASEC_ORDER.length - idx; // 6..1
  });

  // Specialization code position weight: first letter matters most
  const codePosWeight = [3, 2, 1];

  const matches: SpecMatch[] = SPECIALIZATIONS.map((spec) => {
    let score = 0;
    let maxScore = 0;
    spec.code.forEach((code, idx) => {
      const w = codePosWeight[idx] ?? 1;
      score += w * rankWeight[code];
      maxScore += w * RIASEC_ORDER.length;
    });
    return { spec, score: Math.round((score / maxScore) * 100) };
  });

  return matches.sort((a, b) => b.score - a.score).slice(0, limit);
}
