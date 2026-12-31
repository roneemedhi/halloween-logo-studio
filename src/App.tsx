import { useMemo, useState } from 'react';
import { Send, CheckCircle2, AlertTriangle } from 'lucide-react';
import Header from '@/components/Header';
import LogoStudio from '@/components/LogoStudio';
import SubmissionFormPanel from '@/components/SubmissionFormPanel';
import RubricScorer from '@/components/RubricScorer';
import SubmitModal from '@/components/SubmitModal';
import { usePersistentState } from '@/hooks';
import { clampScore, compositeScore, sanitizeForm, sanitizeScores } from '@/logic.js';
import {
  DEFAULT_FORM,
  DEFAULT_SCORES,
  type RubricScores,
  type StudioState,
  type SubmissionForm,
  type ThemeVariant,
} from '@/types';

function App() {
  const [state, setState] = usePersistentState<StudioState>('handshake-halloween-studio-v1', {
    activeTheme: 'ectoplasmic',
    form: DEFAULT_FORM,
    scores: DEFAULT_SCORES,
    submitted: false,
  });

  const [submitOpen, setSubmitOpen] = useState(false);

  const patchForm = (patch: Partial<SubmissionForm>) =>
    setState((s) => ({ ...s, form: { ...s.form, ...patch } }));

  const scores = sanitizeScores(state.scores);
  const form = sanitizeForm(state.form, DEFAULT_FORM);
  const patchScores = (patch: Partial<RubricScores>) =>
    setState((s) => ({ ...s, scores: sanitizeScores({ ...sanitizeScores(s.scores),
      ...Object.fromEntries(Object.entries(patch).map(([k, v]) => [k, clampScore(v)])) }) }));

  const setTheme = (t: ThemeVariant | null) =>
    setState((s) => ({ ...s, activeTheme: t }));

  const total = compositeScore(scores);

  const complianceQuick = useMemo(() => {
    return [
      form.projectTitle.trim().length > 0,
      (() => { try { return !!form.projectUrl && !!new URL(form.projectUrl); } catch { return false; } })(),
      form.description.length > 0 && form.description.length <= 500,
      state.activeTheme !== null,
      !!form.coverImagePreview,
    ];
  }, [state]);

  const passedCount = complianceQuick.filter(Boolean).length;
  const totalCount = complianceQuick.length;

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6">
        {/* hero strip */}
        <div className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-ink-800 via-ink-700 to-ink-800 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Halloween Logo Studio <span className="text-neon-400">& Submission Workspace</span>
              </h2>
              <p className="mt-1 max-w-xl text-sm text-gray-400">
                Generate a Handshake-branded Halloween logo, validate it against the official
                contest rules, tune your rubric scores, and compile a print-ready submission portfolio.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-white/10 bg-ink-900/60 px-4 py-2.5 text-center">
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Composite Score</p>
                <p className="font-display text-2xl font-bold text-white">{total}<span className="text-base text-gray-500">/100</span></p>
              </div>
              <div className="rounded-xl border border-white/10 bg-ink-900/60 px-4 py-2.5 text-center">
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Checks</p>
                <p className={`font-display text-2xl font-bold ${passedCount === totalCount ? 'text-spook-green' : 'text-spook-amber'}`}>
                  {passedCount}/{totalCount}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* main grid */}
        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          {/* LEFT PANEL */}
          <div className="flex flex-col gap-6">
            <LogoStudio activeTheme={state.activeTheme} onThemeChange={setTheme} />
          </div>

          {/* RIGHT PANEL */}
          <div className="flex flex-col gap-6">
            <SubmissionFormPanel form={form} onChange={patchForm} />
            <RubricScorer scores={scores} onChange={patchScores} />
          </div>
        </div>

        {/* primary action */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            onClick={() => setSubmitOpen(true)}
            className="btn-primary w-full max-w-md py-4 text-base"
          >
            <Send className="h-5 w-5" />
            Submit Project to Showcase
          </button>
          <div className="flex items-center gap-4 text-[11px] text-gray-500">
            <span className="flex items-center gap-1">
              {passedCount === totalCount ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-spook-green" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5 text-spook-amber" />
              )}
              {passedCount}/{totalCount} compliance checks passing
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-spook-green" />
              Auto-saved locally
            </span>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 py-6 text-center">
        <p className="text-[11px] text-gray-600">
          Handshake AI Skills Studio Workspace · Halloween Logo Contest · Entry deadline October 22, 2026 11:59 PM PT
        </p>
      </footer>

      <SubmitModal
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
        form={form}
        scores={scores}
        activeTheme={state.activeTheme}
      />
    </div>
  );
}

export default App;
