import { Ghost, Hand, Timer } from 'lucide-react';
import { useCountdown } from '@/hooks';
import { DEADLINE_ISO } from '@/types';
import ThemeToggle from './ThemeToggle';

function TimeUnit({ value, label }: { value: number; label: string }) {
  const pad = (n: number) => n.toString().padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <span className="font-mono text-xl font-semibold tabular-nums text-white">
        {pad(value)}
      </span>
      <span className="text-[10px] uppercase tracking-widest text-gray-500">{label}</span>
    </div>
  );
}

function Sep() {
  return <span className="font-mono text-xl text-neon-500/60">:</span>;
}

export default function Header() {
  const { days, hours, minutes, seconds, expired, totalMs } = useCountdown(DEADLINE_ISO);

  const urgency =
    expired ? 'EXPIRED' : totalMs < 1000 * 60 * 60 * 24 ? 'FINAL HOURS' : totalMs < 1000 * 60 * 60 * 24 * 3 ? 'CLOSING SOON' : 'OPEN';

  const urgencyColor =
    expired || urgency === 'FINAL HOURS'
      ? 'bg-red-500/15 text-red-300 border-red-500/30'
      : urgency === 'CLOSING SOON'
        ? 'bg-spook-amber/15 text-spook-amber border-spook-amber/30'
        : 'bg-spook-green/15 text-spook-green border-spook-green/30';

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-900/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-spook-green shadow-glow">
            <Hand className="h-5 w-5 text-ink-900" strokeWidth={2.5} />
            <Ghost className="absolute -right-1 top-0 h-4 w-4 text-neon-400 drop-shadow-[0_0_4px_rgba(168,85,247,0.8)]" />
          </div>
          <div className="leading-tight">
            <h1 className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
              Handshake AI Skills Studio Workspace
            </h1>
            <p className="text-[11px] text-gray-500">Halloween Logo Studio & Submission Workspace</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ThemeToggle />
          <span className={`chip border ${urgencyColor} hidden sm:inline-flex`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {urgency}
          </span>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-800/80 px-3 py-1.5">
            <div className="flex items-center gap-2 text-gray-400">
              <Timer className="h-4 w-4 text-neon-400" />
              <span className="hidden text-[11px] font-medium uppercase tracking-wider sm:inline">
                Entry Deadline · Oct 22, 11:59 PM PT
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <TimeUnit value={days} label="Days" />
              <Sep />
              <TimeUnit value={hours} label="Hrs" />
              <Sep />
              <TimeUnit value={minutes} label="Min" />
              <Sep />
              <TimeUnit value={seconds} label="Sec" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
