export function LinkedInLogo({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="LinkedIn logo">
      <rect x="2" y="2" width="96" height="96" rx="20" fill="#fff" />
      <circle cx="29" cy="29" r="7" fill="#0a66c2" />
      <rect x="22.5" y="41" width="13" height="38" fill="#0a66c2" />
      <path d="M43 41h12.5v5.5c3-4.2 7.4-6.5 13-6.5 11 0 15.5 7 15.5 18.5V79H71.5V60c0-5.2-1.8-8.5-6.2-8.5-4.8 0-7.8 3.3-7.8 8.8V79H43Z" fill="#0a66c2" />
    </svg>
  );
}

export function GitHubMark({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="#f3ecdc" role="img" aria-label="GitHub logo">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export function PaintingArt() {
  return (
    <svg viewBox="0 0 100 130" preserveAspectRatio="xMidYMid slice" className="block min-h-0 w-full flex-1" role="img" aria-label="Travel painting: an airplane flying over mountains at sunset">
      <defs>
        <linearGradient id="paint-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2a6b" /><stop offset=".45" stopColor="#c8456b" /><stop offset=".8" stopColor="#f6a65a" />
        </linearGradient>
      </defs>
      <rect width="100" height="130" fill="url(#paint-sky)" />
      <circle cx="62" cy="62" r="16" fill="#ffe7a8" />
      <path d="M10 20q3-3 6 0q3-3 6 0M30 12q3-3 6 0q3-3 6 0" fill="none" stroke="#ffe7a8" strokeWidth="1" />
      <path d="M0 78L18 52L30 66L46 44L64 70L80 56L100 76V94H0Z" fill="#4b2f73" />
      <path d="M0 90L22 68L40 84L58 66L78 86L100 72V96H0Z" fill="#2b1d4f" />
      <rect y="92" width="100" height="38" fill="#1c2f5e" />
      <g fill="#f6a65a" opacity=".75"><rect x="50" y="98" width="24" height="2" rx="1" /><rect x="54" y="104" width="16" height="2" rx="1" /><rect x="57" y="110" width="10" height="2" rx="1" /></g>
      <path d="M12 74Q36 22 80 26" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="2 3" opacity=".9" />
      <g transform="translate(82 26) rotate(70)"><path d="M0-7L2.2-2.5L10 1V3L2.2 1.6L1.6 6.5L4.5 8.5V9.5L0 8.5L-4.5 9.5V8.5L-1.6 6.5L-2.2 1.6L-10 3V1L-2.2-2.5Z" fill="#fff" /></g>
      <path d="M46 45C46 45 41 40 41 36.5a5 5 0 0 1 10 0C51 40 46 45 46 45Z" fill="#e8472a" /><circle cx="46" cy="36.5" r="1.8" fill="#fff" />
    </svg>
  );
}

export function MusicArt() {
  return (
    <svg viewBox="0 0 100 100" className="block min-h-0 w-full flex-1" role="img" aria-label="Vinyl record with a music note">
      <circle cx="50" cy="52" r="42" fill="#1b1b1b" />
      <g fill="none" stroke="#3a3a3a" strokeWidth="1"><circle cx="50" cy="52" r="36" /><circle cx="50" cy="52" r="30" /><circle cx="50" cy="52" r="24" /></g>
      <path d="M18 40A36 36 0 0 1 40 20" fill="none" stroke="#fff" strokeWidth="2" opacity=".25" strokeLinecap="round" />
      <circle cx="50" cy="52" r="14" fill="#c8321f" /><circle cx="50" cy="52" r="2.5" fill="#f3ecdc" />
      <g fill="#e8662a"><circle cx="84" cy="20" r="5" /><rect x="87" y="4" width="3" height="17" /><path d="M87 4q9 2 9 11q-4-5-9-6Z" /></g>
    </svg>
  );
}
