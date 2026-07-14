import { Answers } from "./scoring";

const KEY = "riasec.answers";

export function saveAnswers(answers: Answers) {
  try {
    localStorage.setItem(KEY, JSON.stringify(answers));
  } catch {
    /* ignore */
  }
}

export function loadAnswers(): Answers | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Answers;
    if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 0) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function clearAnswers() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
