// Pure numeric logic, shared by the UI and node --test.
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
// Scores: first clamp to 0..1,000,000, then to the 0..100 field range.
export function clampScore(value) { return Math.round(clampNumber(clampNumber(value), 0, 100)); }
export function sanitizeScores(scores) {
  const s = scores && typeof scores === 'object' ? scores : {};
  return { execution: clampScore(s.execution), creativity: clampScore(s.creativity),
           polish: clampScore(s.polish), social: clampScore(s.social) };
}
export function compositeScore(scores) {
  const s = sanitizeScores(scores);
  return Math.round((s.execution + s.creativity + s.polish + s.social) / 4);
}
export function sanitizeForm(form, fallback) {
  const f = form && typeof form === 'object' ? form : {};
  const str = (v, d) => (typeof v === 'string' ? v.slice(0, MAX_INPUT) : d);
  return { projectTitle: str(f.projectTitle, fallback.projectTitle),
           projectUrl: str(f.projectUrl, fallback.projectUrl),
           description: str(f.description, fallback.description),
           coverImageName: typeof f.coverImageName === 'string' ? f.coverImageName.slice(0, 300) : null,
           coverImagePreview: typeof f.coverImagePreview === 'string' && f.coverImagePreview.startsWith('data:image/') ? f.coverImagePreview : null };
}
