export default function BremenSkyline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 600 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Bremen Skyline"
    >
      {/* Blueprint grid lines */}
      <defs>
        <pattern id="bpgrid" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#C8A951" strokeWidth="0.3" opacity="0.18" />
        </pattern>
        <linearGradient id="skyGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8A951" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="600" height="300" fill="url(#bpgrid)" />

      {/* Ground line */}
      <line x1="0" y1="260" x2="600" y2="260" stroke="#C8A951" strokeWidth="0.8" opacity="0.3" />

      {/* === RATHAUS (Bremen Town Hall) - Center-Left === */}
      {/* Main body */}
      <rect x="160" y="160" width="140" height="100" stroke="#C8A951" strokeWidth="1.2" fill="none" opacity="0.7" />
      {/* Gothic stepped gable - top center */}
      <polyline points="195,160 195,130 205,130 205,115 215,115 215,100 225,100 225,90 235,90 235,100 245,100 245,115 255,115 255,130 265,130 265,160" stroke="#C8A951" strokeWidth="1.2" fill="none" opacity="0.8" />
      {/* Left tower */}
      <rect x="155" y="120" width="28" height="140" stroke="#C8A951" strokeWidth="1" fill="none" opacity="0.65" />
      <polygon points="169,100 155,120 183,120" stroke="#C8A951" strokeWidth="1" fill="none" opacity="0.65" />
      {/* Right tower */}
      <rect x="277" y="120" width="28" height="140" stroke="#C8A951" strokeWidth="1" fill="none" opacity="0.65" />
      <polygon points="291,100 277,120 305,120" stroke="#C8A951" strokeWidth="1" fill="none" opacity="0.65" />
      {/* Windows */}
      {[175,200,225,250,275].map((x, i) => (
        <g key={i}>
          <rect x={x} y="185" width="16" height="22" stroke="#C8A951" strokeWidth="0.8" fill="none" opacity="0.5" />
          <line x1={x} y1="196" x2={x+16} y2="196" stroke="#C8A951" strokeWidth="0.5" opacity="0.35" />
        </g>
      ))}
      {/* Arched main door */}
      <path d="M 213 260 L 213 230 Q 228 215 243 230 L 243 260" stroke="#C8A951" strokeWidth="1" fill="none" opacity="0.6" />

      {/* === DOM (Bremen Cathedral) - Right === */}
      {/* Main nave */}
      <rect x="370" y="180" width="100" height="80" stroke="#C8A951" strokeWidth="1.2" fill="none" opacity="0.7" />
      {/* Left tower (tall) */}
      <rect x="358" y="80" width="30" height="180" stroke="#C8A951" strokeWidth="1.1" fill="none" opacity="0.7" />
      {/* Left spire */}
      <polygon points="373,50 358,80 388,80" stroke="#C8A951" strokeWidth="1.1" fill="none" opacity="0.75" />
      <line x1="373" y1="30" x2="373" y2="50" stroke="#C8A951" strokeWidth="1" opacity="0.6" />
      {/* Right tower (tall) */}
      <rect x="452" y="80" width="30" height="180" stroke="#C8A951" strokeWidth="1.1" fill="none" opacity="0.7" />
      {/* Right spire */}
      <polygon points="467,50 452,80 482,80" stroke="#C8A951" strokeWidth="1.1" fill="none" opacity="0.75" />
      <line x1="467" y1="30" x2="467" y2="50" stroke="#C8A951" strokeWidth="1" opacity="0.6" />
      {/* Rose window */}
      <circle cx="420" cy="210" r="14" stroke="#C8A951" strokeWidth="0.8" fill="none" opacity="0.5" />
      <circle cx="420" cy="210" r="7" stroke="#C8A951" strokeWidth="0.6" fill="none" opacity="0.4" />
      {[0,45,90,135,180,225,270,315].map((deg, i) => (
        <line
          key={i}
          x1={420 + 7 * Math.cos((deg * Math.PI) / 180)}
          y1={210 + 7 * Math.sin((deg * Math.PI) / 180)}
          x2={420 + 14 * Math.cos((deg * Math.PI) / 180)}
          y2={210 + 14 * Math.sin((deg * Math.PI) / 180)}
          stroke="#C8A951" strokeWidth="0.6" opacity="0.4"
        />
      ))}
      {/* Dom windows */}
      {[376, 404, 432, 460].map((x, i) => (
        <path key={i} d={`M ${x} 260 L ${x} 235 Q ${x+8} 225 ${x+16} 235 L ${x+16} 260`} stroke="#C8A951" strokeWidth="0.8" fill="none" opacity="0.45" />
      ))}

      {/* === Small buildings far left === */}
      <rect x="40" y="210" width="50" height="50" stroke="#C8A951" strokeWidth="0.8" fill="none" opacity="0.4" />
      <polygon points="65,185 40,210 90,210" stroke="#C8A951" strokeWidth="0.8" fill="none" opacity="0.4" />
      <rect x="68" y="220" width="12" height="20" stroke="#C8A951" strokeWidth="0.6" fill="none" opacity="0.3" />

      {/* Small building far right */}
      <rect x="520" y="220" width="60" height="40" stroke="#C8A951" strokeWidth="0.8" fill="none" opacity="0.4" />
      <line x1="520" y1="220" x2="550" y2="200" stroke="#C8A951" strokeWidth="0.8" opacity="0.4" />
      <line x1="580" y1="220" x2="550" y2="200" stroke="#C8A951" strokeWidth="0.8" opacity="0.4" />

      {/* Subtle glow overlay */}
      <rect width="600" height="300" fill="url(#skyGlow)" />

      {/* Gold dot accents */}
      <circle cx="228" cy="88" r="2" fill="#C8A951" opacity="0.6" />
      <circle cx="373" cy="28" r="2" fill="#C8A951" opacity="0.6" />
      <circle cx="467" cy="28" r="2" fill="#C8A951" opacity="0.6" />
    </svg>
  );
}
