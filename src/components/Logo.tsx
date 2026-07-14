// TRIQI-EDUCATION mark — a hexagonal badge (navy fill, gold ring) with an
// upward compass needle. "TRIQI" (طريقي) means "my path": the compass ties the
// brand to the app's purpose — guiding students to find their direction.
export function TriqiLogo({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      role="img"
      aria-label="TRIQI Education"
    >
      {/* Hexagon badge */}
      <path
        d="M50 4 L88 26 L88 74 L50 96 L12 74 L12 26 Z"
        fill="#243C56"
        stroke="#DDB448"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Inner gold ring */}
      <path
        d="M50 15 L79 32 L79 68 L50 85 L21 68 L21 32 Z"
        fill="none"
        stroke="#DDB448"
        strokeWidth="2"
        strokeOpacity="0.5"
        strokeLinejoin="round"
      />
      {/* Compass needle — pointing up (the path) */}
      <path d="M50 26 L61 58 L50 50 L39 58 Z" fill="#EAC85F" />
      {/* Lower fin */}
      <path d="M50 74 L43 54 L50 60 L57 54 Z" fill="#DDB448" fillOpacity="0.75" />
      {/* Center pivot */}
      <circle cx="50" cy="55" r="3.4" fill="#16273D" stroke="#EAD79D" strokeWidth="1.5" />
    </svg>
  );
}
