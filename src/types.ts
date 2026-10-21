export type ThemeVariant = 'ectoplasmic' | 'cyber' | 'vignette';

export interface RubricScores {
  execution: number;
  creativity: number;
  polish: number;
  social: number;
}

export interface SubmissionForm {
  projectTitle: string;
  projectUrl: string;
  description: string;
  coverImageName: string | null;
  coverImagePreview: string | null;
}

export interface StudioState {
  activeTheme: ThemeVariant | null;
  form: SubmissionForm;
  scores: RubricScores;
  submitted: boolean;
}

export const THEME_META: Record<ThemeVariant, { label: string; tag: string }> = {
  ectoplasmic: { label: 'Ectoplasmic Fusion', tag: 'Neon glow + float' },
  cyber: { label: 'Haunted Cyber-Matrix', tag: 'Spiderwebs + seams' },
  vignette: { label: 'Spooky Vignette', tag: 'Cosmic bat drift' },
};

export const DEFAULT_DESCRIPTION =
  'The Handshake logo takeover leans into a Halloween-themed structural reinterpretation of the square green container and the bold charcoal "H" letterform. The design preserves the rigid geometry, stroke weight, and negative space of the original mark while introducing a tasteful seasonal overlay: animated neon glow mapping, subtle float motion, and cosmic twilight particulate layers. Accessibility and legibility are preserved across both light and dark backdrops at every viewport dimension, ensuring the identity remains crisp and unmistakably Handshake.';

export const DEFAULT_FORM: SubmissionForm = {
  projectTitle: 'Handshake Logo Takeover: The Ectoplasmic Fusion',
  projectUrl: '',
  description: DEFAULT_DESCRIPTION,
  coverImageName: null,
  coverImagePreview: null,
};

export const DEFAULT_SCORES: RubricScores = {
  execution: 78,
  creativity: 84,
  polish: 81,
  social: 67,
};

export const DEADLINE_ISO = '2026-10-22T23:59:00-07:00';

export const RULES = [
  "The 'H' must maintain its real structural shape, spacing, and properties. It cannot warp, melt, or skew.",
  'No other brands, third-party logos, or characters are allowed.',
  'The output must remain crisp and highly legible at all dimensions across light and dark screen backdrops.',
];
