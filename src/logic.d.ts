export const MAX_INPUT: number;
export function clampNumber(value: unknown, min?: number, max?: number): number;
export function clampScore(value: unknown): number;
export function sanitizeScores(scores: unknown): { execution: number; creativity: number; polish: number; social: number };
export function compositeScore(scores: unknown): number;
export function sanitizeForm(form: unknown, fallback: { projectTitle: string; projectUrl: string; description: string }): {
  projectTitle: string; projectUrl: string; description: string;
  coverImageName: string | null; coverImagePreview: string | null };
