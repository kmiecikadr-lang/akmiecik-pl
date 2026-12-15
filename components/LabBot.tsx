// Zielony robocik KMC LAB, który klika na laptopie i „odpala automatyzację”. Czyste SVG + CSS (animacje w globals.css).
export default function LabBot() {
  return (
    <svg viewBox="0 0 260 130" className="labbot h-28 w-auto md:h-32" role="img" aria-label="Robot klika na laptopie">
      {/* laptop */}
      <rect x="132" y="12" width="118" height="80" rx="8" fill="#0d1412" stroke="rgba(255,255,255,.18)" strokeWidth="2" />
      <rect className="lb-line lb-l1" x="144" y="26" width="70" height="5" rx="2.5" fill="#c6ff3d" />
      <rect className="lb-line lb-l2" x="144" y="38" width="88" height="5" rx="2.5" fill="rgba(255,255,255,.45)" />
      <rect className="lb-line lb-l3" x="144" y="50" width="56" height="5" rx="2.5" fill="rgba(255,255,255,.45)" />
      <rect className="lb-btn" x="192" y="64" width="46" height="16" rx="8" fill="rgba(255,255,255,.12)" />
      <path className="lb-check" d="M209 72 l4 4 l8 -8" stroke="#05080a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path className="lb-cursor" d="M0 0 L0 14 L4 10 L7 16 L10 15 L7 9 L12 9 Z" fill="#fff" />
      <path d="M120 96 H258 L250 106 H128 Z" fill="#1a2421" stroke="rgba(255,255,255,.18)" strokeWidth="2" strokeLinejoin="round" />

      {/* robot */}
      <g className="lb-body">
        <line x1="62" y1="22" x2="62" y2="8" stroke="#c6ff3d" strokeWidth="3" strokeLinecap="round" />
        <circle className="lb-antenna" cx="62" cy="7" r="5" fill="#c6ff3d" />
        <rect x="30" y="22" width="64" height="46" rx="16" fill="#c6ff3d" />
        <rect x="40" y="32" width="44" height="24" rx="10" fill="#05080a" />
        <g className="lb-eyes">
          <circle cx="53" cy="44" r="4.5" fill="#c6ff3d" />
          <circle cx="71" cy="44" r="4.5" fill="#c6ff3d" />
        </g>
        <rect x="38" y="72" width="48" height="40" rx="12" fill="#c6ff3d" />
        <circle cx="62" cy="92" r="6" fill="#05080a" />
        <circle className="lb-core" cx="62" cy="92" r="3" fill="#c6ff3d" />
        <g className="lb-arm">
          <path d="M84 84 Q108 86 122 102" stroke="#c6ff3d" strokeWidth="7" strokeLinecap="round" fill="none" />
          <circle cx="123" cy="103" r="5" fill="#c6ff3d" />
        </g>
      </g>
    </svg>
  );
}
