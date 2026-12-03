/**
 * Decorative Sumi-e ink strokes, Sora sky-blue butterflies, and Hanko seal components.
 */

export function HankoSeal({ label = 'FQ', size = 'md' }) {
  const dimension = size === 'sm' ? { width: 34, height: 34, fontSize: '0.95rem' } : undefined;
  return (
    <span className="hanko-seal" style={dimension} aria-hidden="true">
      {label}
    </span>
  );
}

export function EnsoBrushBackdrop({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sumiInkGrad" x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#201E1D" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#2E2A28" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#201E1D" stopOpacity="0.58" />
        </linearGradient>
      </defs>

      {/* Primary sumi enso brushstroke */}
      <path
        d="M368 118 C326 42, 224 14, 138 48 C48 84, 12 184, 46 276 C80 366, 188 408, 282 374 C362 345, 404 262, 386 178"
        stroke="url(#sumiInkGrad)"
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray="960"
      />
      {/* Dry-brush secondary hairline texture */}
      <path
        d="M358 106 C305 32, 200 18, 122 60 C54 96, 26 178, 50 264"
        stroke="#201E1D"
        strokeOpacity="0.32"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="18 9 52 14"
      />
      {/* Delicate ink droplets */}
      <circle cx="386" cy="142" r="4.5" fill="#201E1D" fillOpacity="0.72" />
      <circle cx="399" cy="128" r="2.2" fill="#201E1D" fillOpacity="0.55" />
      <circle cx="70" cy="340" r="3.5" fill="#256EB0" fillOpacity="0.5" />
      <circle cx="56" cy="356" r="2" fill="#201E1D" fillOpacity="0.4" />
    </svg>
  );
}

export function SoraButterfly({ className = '', variant = 'primary' }) {
  const upperLeftFill = variant === 'light' ? '#9FD2FF' : '#7DBCF7';
  const upperRightFill = variant === 'light' ? '#BFE2FF' : '#93C5FD';
  const lowerLeftFill = variant === 'light' ? '#D6ECFF' : '#A5D8FF';
  const lowerRightFill = variant === 'light' ? '#BAE6FD' : '#BAE6FD';
  const strokeColor = variant === 'light' ? '#FAF6E9' : '#201E1D';

  return (
    <svg
      className={className}
      viewBox="0 0 80 70"
      fill="none"
      aria-hidden="true"
    >
      {/* Left upper wing */}
      <path
        d="M38 35 C27 10, 4 6, 6 24 C8 34, 22 39, 38 36 Z"
        fill={upperLeftFill}
        fillOpacity="0.86"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Right upper wing */}
      <path
        d="M42 35 C53 10, 76 6, 74 24 C72 34, 58 39, 42 36 Z"
        fill={upperRightFill}
        fillOpacity="0.86"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Left lower wing */}
      <path
        d="M38 38 C24 41, 12 52, 20 60 C27 64, 35 52, 39 39 Z"
        fill={lowerLeftFill}
        fillOpacity="0.82"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Right lower wing */}
      <path
        d="M42 38 C56 41, 68 52, 60 60 C53 64, 45 52, 41 39 Z"
        fill={lowerRightFill}
        fillOpacity="0.82"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Delicate wing veins */}
      <path
        d="M36 33 L18 19 M44 33 L62 19"
        stroke={strokeColor}
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Body & antennae */}
      <rect x="38.5" y="23" width="3" height="27" rx="1.5" fill={strokeColor} />
      <path
        d="M39 24 C36 16, 31 12, 28 11 M41 24 C44 16, 49 12, 52 11"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SumiDivider() {
  return (
    <div className="sumi-divider" aria-hidden="true">
      <span className="sumi-divider-line" />
      <svg width="26" height="18" viewBox="0 0 26 18" fill="none">
        <path
          d="M13 9 C8 3, 2 3, 3 9 C4 13, 9 13, 13 9 Z"
          fill="#93C5FD"
          fillOpacity="0.72"
          stroke="#201E1D"
          strokeWidth="1"
        />
        <path
          d="M13 9 C18 3, 24 3, 23 9 C22 13, 17 13, 13 9 Z"
          fill="#BAE6FD"
          fillOpacity="0.72"
          stroke="#201E1D"
          strokeWidth="1"
        />
      </svg>
      <span className="sumi-divider-line" />
    </div>
  );
}
