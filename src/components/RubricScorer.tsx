import { Trophy, Gauge, Palette, Eye, Share2 } from 'lucide-react';
import { useState } from 'react';
import type { RubricScores } from '@/types';
import { clampScore, compositeScore } from '@/logic.js';

interface Props {
  scores: RubricScores;
  onChange: (patch: Partial<RubricScores>) => void;
}

const METRICS: {
  key: keyof RubricScores;
  label: string;
  weight: number;
  icon: typeof Gauge;
  desc: string;
}[] = [
  { key: 'execution', label: 'Execution', weight: 25, icon: Gauge, desc: 'Production readiness and scaling' },
  { key: 'creativity', label: 'Creativity', weight: 25, icon: Palette, desc: 'Original thematic identity adaptations' },
  { key: 'polish', label: 'Polish & Thoughtfulness', weight: 25, icon: Eye, desc: 'Color palette accessibility and balance' },
  { key: 'social', label: 'Social Rank Percentile', weight: 25, icon: Share2, desc: 'Showcase audience engagement bands' },
];

function band(score: number) {
  if (score >= 90) return { label: 'Elite', color: 'text-spook-green' };
  if (score >= 75) return { label: 'Strong', color: 'text-neon-300' };
  if (score >= 60) return { label: 'Solid', color: 'text-spook-amber' };
  return { label: 'Developing', color: 'text-red-300' };
}

export default function RubricScorer({ scores, onChange }: Props) {
  const [note, setNote] = useState('');
  const total = compositeScore(scores);
  const setScore = (key: keyof RubricScores, raw: string) => {
    const n = Number(raw);
    const clamped = clampScore(n);
    setNote(raw.trim() !== '' && Number.isFinite(n) && n !== clamped
      ? `Score limited to 0 to 100. You entered ${raw}, so ${clamped} is used. Inputs are first limited to 0 to 1,000,000.`
      : '');
    onChange({ [key]: clamped } as Partial<RubricScores>);
  };
  const overall = band(total);

  return (
    <div className="panel flex flex-col gap-4 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-white">Dynamic Rubric Scoring Simulator</h2>
          <p className="text-xs text-gray-500">Live scorecard against official evaluation metrics.</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1.5">
            <Trophy className={`h-5 w-5 ${overall.color}`} />
            <span className="font-display text-3xl font-bold tabular-nums text-white">{total}</span>
            <span className="text-lg text-gray-500">/100</span>
          </div>
          <p className={`text-xs font-semibold ${overall.color}`}>{overall.label} tier</p>
        </div>
      </div>

      {/* overall ring */}
      <div className="flex items-center gap-3">
        <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-ink-500">
          <div
            className="h-full rounded-full bg-gradient-to-r from-neon-600 via-neon-500 to-spook-green transition-all duration-300"
            style={{ width: `${total}%` }}
          />
        </div>
        <span className="font-mono text-xs text-gray-400">{total}%</span>
      </div>

      <div className="divider" />

      {/* individual sliders */}
      <div className="space-y-4">
        {METRICS.map(({ key, label, weight, icon: Icon, desc }) => {
          const val = clampScore(scores[key]);
          const b = band(val);
          return (
            <div key={key} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-md bg-white/5 text-gray-300">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-200">{label}</p>
                    <p className="text-[10px] text-gray-500">{desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`font-mono text-lg font-semibold tabular-nums ${b.color}`}>{val}</span>
                  <span className="ml-1.5 text-[10px] font-medium text-gray-500">· {weight}%</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={val}
                onChange={(e) => setScore(key, e.target.value)}
                className="rubric-slider w-full"
                style={{ ['--val' as string]: `${val}%` }}
                aria-label={`${label} score`}
              />
              <label className="flex items-center gap-2 text-xs text-gray-400">
                {label} score (0 to 100)
                <input type="number" inputMode="numeric" min={0} max={100} value={val}
                  aria-label={`${label} score number`}
                  onChange={(e) => setScore(key, e.target.value)}
                  className="input-base !w-28" />
              </label>
              <div className="flex justify-between text-[11px] uppercase tracking-wider text-gray-600">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>
          );
        })}
      </div>

      {note && <p role="status" className="text-sm text-spook-amber">{note}</p>}
      <p className="text-xs text-gray-500">Scores are limited to 0 to 100, after first limiting any typed value to 0 to 1,000,000. Try -50, 0 or 2,000,000 in a score box to see the limit explained. Zero everywhere gives a composite of 0.</p>
      {/* weighted contribution */}
      <div className="rounded-lg border border-white/10 bg-ink-900/60 p-3">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
          Weighted contribution to final score
        </p>
        <div className="flex h-2.5 overflow-hidden rounded-full">
          {METRICS.map(({ key, label }) => {
            const w = (scores[key] / 100) * 25;
            const color =
              key === 'execution'
                ? 'bg-neon-500'
                : key === 'creativity'
                  ? 'bg-spook-orange'
                  : key === 'polish'
                    ? 'bg-spook-green'
                    : 'bg-spook-amber';
            return (
              <div
                key={key}
                className={`${color} transition-all duration-300`}
                style={{ width: `${w}%` }}
                title={`${label}: ${w.toFixed(0)} pts`}
              />
            );
          })}
        </div>
        <div className="mt-1.5 flex justify-between text-[9px] text-gray-500">
          <span>Exec {(scores.execution * 0.25).toFixed(0)}</span>
          <span>Creat {(scores.creativity * 0.25).toFixed(0)}</span>
          <span>Polish {(scores.polish * 0.25).toFixed(0)}</span>
          <span>Social {(scores.social * 0.25).toFixed(0)}</span>
        </div>
      </div>
    </div>
  );
}
