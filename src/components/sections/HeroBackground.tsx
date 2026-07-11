export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Calm, near-flat navy base */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 to-navy-900" />

      {/* Very subtle financial line motif */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.12]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="var(--color-gold-400)" strokeWidth="1">
          <path d="M0 760 L220 660 L420 700 L640 560 L860 610 L1080 420 L1300 470 L1440 320" />
        </g>
      </svg>

      {/* Very subtle grid overlay */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.04]" aria-hidden="true">
        <defs>
          <pattern id="hero-grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M64 0H0V64" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>
    </div>
  );
}
