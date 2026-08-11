export function SkauraLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 64"
      role="img"
      aria-label="SKAURA Event Management"
      className={className}
    >
      <defs>
        <linearGradient id="skauraGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe9a0" />
          <stop offset="40%" stopColor="#e8c547" />
          <stop offset="100%" stopColor="#b8860b" />
        </linearGradient>
        <linearGradient id="skauraRing" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f6de7a" />
          <stop offset="100%" stopColor="#c9a227" />
        </linearGradient>
      </defs>

      {/* Mark */}
      <circle cx="32" cy="32" r="30" fill="#0a0f22" />
      <circle
        cx="32"
        cy="32"
        r="27.5"
        fill="none"
        stroke="url(#skauraRing)"
        strokeWidth="3"
      />
      <circle
        cx="32"
        cy="32"
        r="22"
        fill="none"
        stroke="url(#skauraRing)"
        strokeWidth="1.2"
        opacity="0.75"
      />

      {/* Bold A */}
      <path
        d="M32 13 L47 49 H40.8 L37.2 39.2 H26.8 L23.2 49 H17 Z M28.2 34.2 H35.8 L32 23.8 Z"
        fill="url(#skauraGold)"
      />

      {/* Aura arc (reads as AG flourish) */}
      <path
        d="M19.5 30.5 C25 25.2, 39 25.2, 44.5 30.5"
        fill="none"
        stroke="url(#skauraGold)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="32" cy="12.2" r="2" fill="#fff3c0" />

      {/* Wordmark */}
      <text
        x="74"
        y="29"
        fill="#ffffff"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="24"
        fontWeight="700"
        letterSpacing="4"
      >
        SKAURA
      </text>
      <text
        x="74"
        y="48"
        fill="#e8c547"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="11"
        fontWeight="600"
        letterSpacing="3.2"
      >
        EVENT MANAGEMENT
      </text>
    </svg>
  )
}
