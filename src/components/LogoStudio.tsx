import { Sparkles, CircuitBoard, Moon, Info, RotateCcw, Maximize2, Minimize2 } from 'lucide-react';
import { useState } from 'react';
import LogoCanvas from './LogoCanvas';
import { THEME_META, RULES, type ThemeVariant } from '@/types';

const THEMES: { id: ThemeVariant; icon: typeof Sparkles; desc: string }[] = [
  { id: 'ectoplasmic', icon: Sparkles, desc: 'Animated neon glow map behind the H with a subtle float motion.' },
  { id: 'cyber', icon: CircuitBoard, desc: 'Intricate micro-spiderwebs and mechanical seams on the outer perimeter.' },
  { id: 'vignette', icon: Moon, desc: 'Cosmic twilight purple gradient with tiny floating bat particulate layers.' },
];

interface Props {
  activeTheme: ThemeVariant | null;
  onThemeChange: (t: ThemeVariant | null) => void;
}

export default function LogoStudio({ activeTheme, onThemeChange }: Props) {
  const [zoom, setZoom] = useState(false);

  const toggle = (t: ThemeVariant) => {
    onThemeChange(activeTheme === t ? null : t);
  };

  return (
    <section className="panel flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-white">Logo Canvas Studio</h2>
          <p className="text-xs text-gray-500">Apply Halloween overlays while preserving the Handshake identity.</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setZoom((z) => !z)}
            className="btn-ghost !px-2.5 !py-2"
            title={zoom ? 'Fit' : 'Zoom'}
            aria-label={zoom ? 'Fit canvas' : 'Zoom canvas'}
          >
            {zoom ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <button
            onClick={() => onThemeChange(null)}
            className="btn-ghost !px-2.5 !py-2"
            title="Reset overlays"
            aria-label="Reset all overlays"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Canvas viewport */}
      <div className="canvas-stage relative overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(circle_at_center,rgba(40,40,50,0.7),rgba(10,10,11,0.95))]">
        {/* checkerboard floor for context */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(45deg,#fff 25%,transparent 25%),linear-gradient(-45deg,#fff 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#fff 75%),linear-gradient(-45deg,transparent 75%,#fff 75%)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0,0 10px,10px -10px,-10px 0',
          }}
        />
        <div className={`grid place-items-center px-8 py-10 ${zoom ? 'scale-110' : ''} transition-transform duration-300`}>
          <LogoCanvas
            theme={activeTheme}
            className="h-64 w-64 drop-shadow-[0_8px_30px_rgba(0,0,0,0.5)] sm:h-72 sm:w-72"
          />
        </div>
        {/* theme badge */}
        <div className="absolute left-3 top-3">
          {activeTheme ? (
            <span className="chip border border-neon-500/40 bg-neon-500/15 text-neon-300">
              <span className="h-1.5 w-1.5 rounded-full bg-neon-400 animate-pulse" />
              {THEME_META[activeTheme].label}
            </span>
          ) : (
            <span className="chip border border-white/10 bg-ink-700/80 text-gray-400">
              Base identity
            </span>
          )}
        </div>
        <div className="absolute bottom-3 right-3 rounded-md bg-ink-900/80 px-2 py-1 font-mono text-[11px] text-gray-600">
          200×200 · SVG · vector
        </div>
      </div>

      {/* Rules block */}
      <div className="rounded-xl border border-spook-green/25 bg-spook-green/[0.06] p-4">
        <div className="mb-2.5 flex items-center gap-2">
          <Info className="h-4 w-4 text-spook-green" />
          <h3 className="text-sm font-semibold text-spook-green">Strictly Enforced Design Rules</h3>
        </div>
        <ul className="space-y-1.5">
          {RULES.map((r, i) => (
            <li key={i} className="flex gap-2 text-xs leading-relaxed text-gray-300">
              <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-spook-green/70" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Transformation engine */}
      <div>
        <h3 className="label-base mb-2.5">Interactive Transformation Engine</h3>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {THEMES.map(({ id, icon: Icon, desc }) => {
            const active = activeTheme === id;
            return (
              <button
                key={id}
                onClick={() => toggle(id)}
                aria-pressed={active}
                className={`group relative flex flex-col gap-2 rounded-xl border p-3 text-left transition-all duration-200 ${
                  active
                    ? 'border-neon-500/60 bg-neon-500/10 shadow-glow'
                    : 'border-white/10 bg-ink-700/60 hover:border-white/20 hover:bg-ink-600/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-lg ${
                      active ? 'bg-neon-500/20 text-neon-300' : 'bg-white/5 text-gray-400'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span
                    className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
                      active ? 'bg-neon-500' : 'bg-ink-500'
                    }`}
                  >
                    <span
                      className={`h-4 w-4 rounded-full bg-white transition-transform ${
                        active ? 'translate-x-4' : ''
                      }`}
                    />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {THEME_META[id].label}
                  </p>
                  <p className="text-[11px] leading-snug text-gray-500">{desc}</p>
                </div>
              </button>
            );
          })}
        </div>
        {activeTheme && (
          <p className="mt-2 text-[11px] text-gray-500">
            Active overlay: <span className="text-neon-300">{THEME_META[activeTheme].tag}</span>. Structural shape of the H is preserved.
          </p>
        )}
      </div>
    </section>
  );
}
