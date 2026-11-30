export const BEST_SCORE_KEY = "snake.bestScore";

export function readBestScore(storage) {
  try {
    if (!storage) return 0;
    const value = storage.getItem(BEST_SCORE_KEY);
    if (value === null) return 0;
    const parsed = Number(value);
    return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function writeBestScore(storage, score) {
  try {
    if (!storage || !Number.isSafeInteger(score) || score < 0) return;
    storage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    // Storage can be unavailable or blocked; the in-memory score remains usable.
  }
}
