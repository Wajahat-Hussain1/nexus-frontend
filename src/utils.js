export const clamp01 = (v) => Math.max(0, Math.min(1, v));

export const pad3 = (n) => String(Math.round(n)).padStart(3, '0');

/** Safe matchMedia: returns false where it is unavailable (e.g. test envs). */
export const media = (query) =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia(query).matches;

/** Position / scale / opacity of card i for a given scroll position. */
export function cardStyle(i, total, y, vh) {
  const entry = i === 0 ? 1 : clamp01((y - (i - 1) * vh) / vh);
  const recede = i === total - 1 ? 0 : clamp01((y - i * vh) / vh);
  return {
    transform: `translateY(${(1 - entry) * 100}%) scale(${1 - 0.1 * recede})`,
    opacity: String(1 - 0.6 * recede),
  };
}
