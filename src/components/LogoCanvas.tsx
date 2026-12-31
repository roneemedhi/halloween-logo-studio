import { memo } from 'react';
import type { ThemeVariant } from '@/types';

function CyberWebs() {
  return (
    <g className="pointer-events-none">
      {/* corner spiderwebs */}
      <path d="M4 4 L40 4 M4 4 L4 40 M4 4 L34 34" className="web-line" />
      <path d="M10 4 L10 14 L4 14 M18 4 L18 26 L4 26 M26 4 L26 38 L4 38" className="web-line" />
      <path d="M4 10 L14 10 L14 4 M4 18 L26 18 L26 4 M4 26 L38 26 L38 4" className="web-line" />

      <path d="M196 4 L160 4 M196 4 L196 40 M196 4 L166 34" className="web-line" />
      <path d="M190 4 L190 14 L196 14 M182 4 L182 26 L196 26 M174 4 L174 38 L196 38" className="web-line" />

      <path d="M4 196 L40 196 M4 196 L4 160 M4 196 L34 166" className="web-line" />
      <path d="M10 196 L10 186 L4 186 M18 196 L18 174 L4 174 M26 196 L26 162 L4 162" className="web-line" />

      <path d="M196 196 L160 196 M196 196 L196 160 M196 196 L166 166" className="web-line" />
      <path d="M190 196 L190 186 L196 186 M182 196 L182 174 L196 174 M174 196 L174 162 L196 162" className="web-line" />

      {/* mechanical seams on outer perimeter */}
      <rect x="6" y="6" width="188" height="188" rx="18" className="web-line-thick" strokeDasharray="2 4" />
      {/* bolts at corners */}
      {[
        [14, 14],
        [186, 14],
        [14, 186],
        [186, 186],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.5" fill="rgba(192,132,252,0.8)" stroke="none" />
      ))}
      {/* small spider */}
      <g transform="translate(168,168)" opacity="0.8">
        <circle cx="0" cy="0" r="2.2" fill="rgba(192,132,252,0.85)" />
        <line x1="-4" y1="-2" x2="-1" y2="0" stroke="rgba(192,132,252,0.7)" strokeWidth="0.5" />
        <line x1="-4" y1="0" x2="-1" y2="0" stroke="rgba(192,132,252,0.7)" strokeWidth="0.5" />
        <line x1="-4" y1="2" x2="-1" y2="0" stroke="rgba(192,132,252,0.7)" strokeWidth="0.5" />
        <line x1="4" y1="-2" x2="1" y2="0" stroke="rgba(192,132,252,0.7)" strokeWidth="0.5" />
        <line x1="4" y1="0" x2="1" y2="0" stroke="rgba(192,132,252,0.7)" strokeWidth="0.5" />
        <line x1="4" y1="2" x2="1" y2="0" stroke="rgba(192,132,252,0.7)" strokeWidth="0.5" />
      </g>
    </g>
  );
}

function BatParticles() {
  const bats = [
    { x: 30, y: 60, delay: '0s', dur: '6s' },
    { x: 150, y: 80, delay: '1.5s', dur: '7s' },
    { x: 70, y: 40, delay: '3s', dur: '5.5s' },
    { x: 110, y: 70, delay: '2s', dur: '6.5s' },
    { x: 170, y: 50, delay: '4s', dur: '7.5s' },
    { x: 50, y: 90, delay: '0.5s', dur: '5s' },
  ];
  return (
    <g className="pointer-events-none">
      {bats.map((b, i) => (
        <g
          key={i}
          style={{
            transformOrigin: `${b.x}px ${b.y}px`,
            animation: `batswarm ${b.dur} ease-in-out ${b.delay} infinite`,
          }}
        >
          <path
            d={`M${b.x} ${b.y} l-3 -2 q1 1 3 0 q2 1 3 0 z`}
            fill="rgba(168,85,247,0.85)"
          />
        </g>
      ))}
      {/* floating dust */}
      {Array.from({ length: 12 }).map((_, i) => (
        <circle
          key={`d${i}`}
          cx={20 + i * 14}
          cy={100 + (i % 3) * 30}
          r="0.8"
          fill="rgba(216,180,254,0.5)"
          style={{
            transformOrigin: '0 0',
            animation: `drift ${5 + (i % 4)}s linear ${i * 0.4}s infinite`,
          }}
        />
      ))}
    </g>
  );
}

interface LogoCanvasProps {
  theme: ThemeVariant | null;
  className?: string;
}

function LogoCanvasImpl({ theme, className = '' }: LogoCanvasProps) {
  const ectoplasmic = theme === 'ectoplasmic';
  const cyber = theme === 'cyber';
  const vignette = theme === 'vignette';

  // container background varies by theme
  const containerFill = vignette
    ? 'url(#vignetteGrad)'
    : '#22c55e';

  const containerStroke = cyber ? 'rgba(192,132,252,0.4)' : 'rgba(0,0,0,0.18)';

  const hFill = ectoplasmic ? '#1a1a1d' : vignette ? '#0a0a0b' : '#1a1a1d';
  const hFilter = ectoplasmic ? 'url(#ectoGlow)' : undefined;

  const floatClass = ectoplasmic ? 'animate-float' : '';

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Handshake logo with Halloween overlay"
    >
      <defs>
        <radialGradient id="vignetteGrad" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#3b1d6e" />
          <stop offset="55%" stopColor="#1e1038" />
          <stop offset="100%" stopColor="#0a0a0b" />
        </radialGradient>
        <linearGradient id="ectoH" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a3a42" />
          <stop offset="100%" stopColor="#121212" />
        </linearGradient>
        <filter id="ectoGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#a855f7" floodOpacity="0.9" />
        </filter>
      </defs>

      {/* cosmic bg for vignette */}
      {vignette && (
        <rect x="0" y="0" width="200" height="200" rx="24" fill="url(#vignetteGrad)" />
      )}

      {/* the square green Handshake container — structural shape preserved */}
      <rect
        x="8"
        y="8"
        width="184"
        height="184"
        rx="24"
        fill={containerFill}
        stroke={containerStroke}
        strokeWidth="1.5"
        shapeRendering="geometricPrecision"
      />

      {/* ectoplasmic glow halo behind H */}
      {ectoplasmic && (
        <g className="animate-pulse-glow">
          <text
            x="100"
            y="100"
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="120"
            aria-hidden="true"
            fill="rgba(168,85,247,0.25)"
            style={{ filter: 'blur(8px)' }}
          >
            H
          </text>
        </g>
      )}

      {/* the H — rigid structure maintained */}
      <g className={floatClass}>
        <text
          x="100"
          y="100"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Space Grotesk, sans-serif"
          fontWeight="700"
          fontSize="120"
          fill={ectoplasmic ? 'url(#ectoH)' : hFill}
          filter={hFilter}
          style={{ letterSpacing: '-0.02em' }}
          shapeRendering="geometricPrecision"
        >
          H
        </text>
      </g>

      {/* cyber overlay */}
      {cyber && <CyberWebs />}

      {/* vignette bats + dust */}
      {vignette && <BatParticles />}

      {/* vignette corner darkening */}
      {vignette && (
        <rect x="0" y="0" width="200" height="200" rx="24" fill="url(#vignetteGrad)" opacity="0.15" />
      )}
    </svg>
  );
}

const LogoCanvas = memo(LogoCanvasImpl);
export default LogoCanvas;
