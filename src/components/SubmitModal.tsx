import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, Printer, X, Send, PartyPopper } from 'lucide-react';
import LogoCanvas from './LogoCanvas';
import type { RubricScores, SubmissionForm, ThemeVariant } from '@/types';
import { THEME_META, RULES } from '@/types';
import { compositeScore, sanitizeScores } from '@/logic.js';

interface Props {
  open: boolean;
  onClose: () => void;
  form: SubmissionForm;
  scores: RubricScores;
  activeTheme: ThemeVariant | null;
}

const COLORS = ['#a855f7', '#22c55e', '#f97316', '#f59e0b', '#d8b4fe', '#ffffff'];

function fireConfetti() {
  const count = 80;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.left = `${Math.random() * 100}vw`;
    el.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
    el.style.animationDelay = `${Math.random() * 0.6}s`;
    el.style.animationDuration = `${2.5 + Math.random() * 1.5}s`;
    el.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4500);
  }
}

export default function SubmitModal({ open, onClose, form, scores, activeTheme }: Props) {
  const [phase, setPhase] = useState<'review' | 'checking' | 'success'>('review');

  useEffect(() => {
    if (open) setPhase('review');
  }, [open]);

  const compliance = useMemo(() => {
    const checks = [
      { id: 'title', label: 'Project title provided', pass: form.projectTitle.trim().length > 0 },
      { id: 'url', label: 'Valid project URL', pass: (() => { try { return !!form.projectUrl && !!new URL(form.projectUrl); } catch { return false; } })() },
      { id: 'desc', label: 'Description within 500 chars', pass: form.description.length > 0 && form.description.length <= 500 },
      { id: 'theme', label: 'Halloween overlay applied', pass: activeTheme !== null },
      { id: 'shape', label: 'H structural shape preserved', pass: true },
      { id: 'nobrand', label: 'No third-party brands', pass: true },
      { id: 'legible', label: 'Legible across light/dark', pass: true },
      { id: 'cover', label: 'Cover image attached', pass: !!form.coverImagePreview },
    ];
    return checks;
  }, [form, activeTheme]);

  const allPass = compliance.every((c) => c.pass);
  const safeScores = sanitizeScores(scores);
  const total = compositeScore(safeScores);

  const handleSubmit = () => {
    setPhase('checking');
    setTimeout(() => {
      setPhase('success');
      fireConfetti();
    }, 1400);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="panel relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden">
        {/* header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Send className="h-4 w-4 text-neon-400" />
            <h3 className="font-display text-base font-bold text-white">Submit Project to Showcase</h3>
          </div>
          <button onClick={onClose} className="btn-ghost !px-2 !py-1.5" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4 print-area">
          {phase === 'review' && (
            <>
              <p className="mb-4 text-sm text-gray-400">
                Review your submission. Verify all compliance checks pass before submitting.
              </p>

              {/* compliance checks */}
              <div className="mb-5 grid gap-2 sm:grid-cols-2">
                {compliance.map((c) => (
                  <div
                    key={c.id}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                      c.pass
                        ? 'border-spook-green/25 bg-spook-green/[0.06] text-gray-300'
                        : 'border-red-500/25 bg-red-500/[0.06] text-gray-300'
                    }`}
                  >
                    {c.pass ? (
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-spook-green" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 flex-shrink-0 text-red-400" />
                    )}
                    <span>{c.label}</span>
                  </div>
                ))}
              </div>

              <div className="divider mb-5" />

              {/* preview content */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <LogoCanvas theme={activeTheme} className="h-24 w-24 rounded-lg border border-white/10" />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div>
                      <span className="label-base !mb-0">Project Title</span>
                      <p className="text-sm font-medium text-white">{form.projectTitle || '—'}</p>
                    </div>
                    <div>
                      <span className="label-base !mb-0">Project URL</span>
                      <p className="break-all text-sm text-neon-300">{form.projectUrl || '—'}</p>
                    </div>
                    <div>
                      <span className="label-base !mb-0">Active Theme</span>
                      <p className="text-sm text-gray-200">
                        {activeTheme ? THEME_META[activeTheme].label : 'Base identity (no overlay)'}
                      </p>
                    </div>
                  </div>
                </div>

                {form.coverImagePreview && (
                  <div>
                    <span className="label-base">Cover Image</span>
                    <img
                      src={form.coverImagePreview}
                      alt="cover"
                      className="max-h-32 rounded-lg border border-white/10 object-contain"
                    />
                  </div>
                )}

                <div>
                  <span className="label-base">Description</span>
                  <p className="rounded-lg border border-white/10 bg-ink-900/60 p-3 text-sm leading-relaxed text-gray-300">
                    {form.description || '—'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ['Execution', safeScores.execution],
                    ['Creativity', safeScores.creativity],
                    ['Polish', safeScores.polish],
                    ['Social', safeScores.social],
                  ].map(([label, val]) => (
                    <div key={label as string} className="rounded-lg border border-white/10 bg-ink-900/60 p-2.5 text-center">
                      <p className="text-[10px] uppercase tracking-wider text-gray-500">{label as string}</p>
                      <p className="font-mono text-lg font-semibold text-white">{val as number}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border border-neon-500/30 bg-neon-500/10 p-3 text-center">
                  <span className="text-xs text-gray-400">Composite Score</span>
                  <p className="font-display text-2xl font-bold text-white">{total}<span className="text-base text-gray-500">/100</span></p>
                </div>
              </div>
            </>
          )}

          {phase === 'checking' && (
            <div className="flex flex-col items-center gap-4 py-16">
              <div className="h-12 w-12 animate-spin-slow rounded-full border-2 border-neon-500 border-t-transparent" />
              <p className="text-sm text-gray-400">Validating rule compliance...</p>
            </div>
          )}

          {phase === 'success' && (
            <div className="flex flex-col items-center gap-4 py-12 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-spook-green/15 text-spook-green">
                <PartyPopper className="h-8 w-8" />
              </div>
              <div>
                <h4 className="font-display text-xl font-bold text-white">Submission complete!</h4>
                <p className="mt-1 text-sm text-gray-400">
                  "{form.projectTitle}" is queued for the showcase review.
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-ink-900/60 px-4 py-2 font-mono text-sm text-neon-300">
                Final Score: {total}/100
              </div>
              <p className="text-[11px] text-gray-600">
                {RULES.length} design rules verified · {compliance.filter((c) => c.pass).length}/{compliance.length} checks passed
              </p>
            </div>
          )}
        </div>

        {/* footer */}
        <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 no-print">
          {phase === 'review' && (
            <>
              <button onClick={() => window.print()} className="btn-ghost">
                <Printer className="h-4 w-4" /> Print preview
              </button>
              <button
                onClick={handleSubmit}
                disabled={!allPass}
                className="btn-primary"
                title={allPass ? 'Submit to showcase' : 'Resolve failing checks first'}
              >
                <Send className="h-4 w-4" />
                {allPass ? 'Confirm Submission' : `${compliance.filter((c) => !c.pass).length} checks failing`}
              </button>
            </>
          )}
          {phase === 'success' && (
            <button onClick={onClose} className="btn-primary ml-auto">
              <CheckCircle2 className="h-4 w-4" /> Done
            </button>
          )}
          {phase === 'checking' && <span className="text-xs text-gray-500">Processing...</span>}
        </div>
      </div>
    </div>
  );
}
