import { P_CLASS, Q_CLASS, at, atQ } from '@/lib/layout';

export function Floor() {
  return <div className="absolute -right-[100vw] -bottom-[2%] -left-[100vw] top-[81.2%] bg-linear-to-b from-[#a8acad] to-[#868b8e] shadow-[inset_0_2.4em_3em_-1.5em_rgba(0,0,0,.3)] wide:top-[80%]" />;
}

export function Glow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute top-[61%] left-[66.5%] aspect-square w-[110cqw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(255,196,100,.6),rgba(255,196,100,.22)_34%,transparent_66%)] transition-opacity duration-500 group-data-[off=true]:opacity-0 wide:top-[55%] wide:left-[64.8%] wide:w-[60cqw]" />
  );
}

/** Sideboard: top slab, two panel seams and two legs */
export function Sideboard() {
  const seam = 'z-2 bg-black/30';
  const leg = 'z-1 bg-[#5d3b20] [clip-path:polygon(0_0,100%_0,80%_100%,20%_100%)]';
  return (
    <>
      <div className={`${P_CLASS} z-2 shadow-[0_1.2em_2.4em_rgba(0,0,0,.3)]`}
        style={{ ...at([32, 66.9, 48, 11.5], [31, 66, 47, 11]),
          background: 'linear-gradient(#c68c58 0 20%,#9a643a 20% 21.5%,transparent 21.5%),repeating-linear-gradient(90deg,rgba(0,0,0,.05) 0 2px,transparent 2px 9px),#8a5832' }} />
      <i className={`${P_CLASS} ${seam}`} style={{ ...at([49.8, 70.4, null, 7.6], [46.5, 69.3, null, 7.5]), width: '.3em' }} />
      <i className={`${P_CLASS} ${seam}`} style={{ ...at([67.5, 70.4, null, 7.6], [63, 69.3, null, 7.5]), width: '.3em' }} />
      <i className={`${P_CLASS} ${leg}`} style={{ ...at([34, 78.4, null, 6.2], [33, 76, null, 7]), width: '1.7em' }} />
      <i className={`${P_CLASS} ${leg}`} style={{ ...at([76.5, 78.4, null, 6.2], [75.5, 76, null, 7]), width: '1.7em' }} />
    </>
  );
}

export function Plant() {
  return (
    <svg className={`${Q_CLASS} z-3 block`} style={atQ([34.5, 33.1, 14], [33, 34, 6])} viewBox="0 0 120 170" aria-hidden="true">
      <g fill="#2f6b45">
        <path d="M60 112 C48 60 52 30 58 6 C68 40 72 80 68 112Z" /><path d="M50 114 C30 82 26 50 32 28 C46 56 56 84 58 114Z" />
        <path d="M68 114 C80 82 92 62 102 42 C104 70 86 98 78 114Z" /><path d="M42 116 C22 100 12 84 10 68 C28 78 40 94 50 116Z" />
        <path d="M76 116 C90 100 106 92 114 78 C112 98 96 112 86 116Z" />
      </g>
      <path d="M20 108 H100 L92 160 Q60 170 28 160Z" fill="#d9d5cc" />
    </svg>
  );
}

export function Lamp({ onToggle, off }) {
  return (
    <button onClick={onToggle} aria-label="Turn the lamp on or off" aria-pressed={!off}
      className={`${Q_CLASS} z-3 cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-poster-red`}
      style={atQ([62, 33.1, 9], [62, 34, 5.5])}>
      <svg viewBox="0 0 100 150" aria-hidden="true" className="block w-full">
        <defs>
          <radialGradient id="shade-glow" cx=".5" cy=".5" r=".6"><stop offset="0" stopColor="#fff3cc" /><stop offset="1" stopColor="#e6c27c" /></radialGradient>
        </defs>
        <ellipse cx="50" cy="146" rx="38" ry="3" fill="rgba(0,0,0,.25)" />
        <path d="M16 132Q16 126 50 126Q84 126 84 132V138Q84 143 50 143Q16 143 16 138Z" fill="#222" />
        <rect x="35" y="64" width="30" height="64" rx="15" fill="none" stroke="#2b2b2b" strokeWidth="5" />
        <rect x="48" y="58" width="4" height="68" fill="#c9a24a" />
        <rect x="44" y="52" width="12" height="8" rx="2" fill="#c9a24a" />
        <rect x="6" y="4" width="88" height="50" rx="3" fill="#8d856f" />
        <rect x="6" y="4" width="88" height="50" rx="3" fill="url(#shade-glow)" className="transition-opacity duration-300 group-data-[off=true]:opacity-0" />
        <rect x="6" y="4" width="88" height="2" fill="#b9a780" opacity=".6" />
        <rect x="6" y="52" width="88" height="2.5" fill="#fff6d8" opacity=".8" />
      </svg>
    </button>
  );
}

export function Books() {
  const base = '-mt-px block h-[2em] px-[.8em] text-[length:max(5px,.9em)] leading-[2em] font-semibold shadow-[0_.2em_.3em_rgba(0,0,0,.3)]';
  return (
    <div className={`${Q_CLASS} z-3`} style={atQ([72.2, 33.1, 7.6], [69.2, 34, 5])}>
      <b className={`${base} bg-poster-green text-cream`}>Toshio</b>
      <b className={`${base} ml-[5%] w-[90%] bg-cream text-ink`}>Design</b>
      <b className={`${base} w-[96%] bg-ink text-cream`}>Fahad</b>
    </div>
  );
}

export function Bookshelf() {
  const rows = [
    [46, [[12, 9, 30, '#c8321f'], [22, 8, 26, '#f3ecdc'], [31, 10, 32, '#1f6b45'], [43, 8, 24, '#e8662a'], [62, 12, 28, '#1d4f9c'], [75, 9, 22, '#1b1b1b']]],
    [92, [[12, 10, 26, '#1b1b1b'], [23, 9, 32, '#e8662a'], [33, 8, 24, '#f3ecdc'], [58, 11, 30, '#1f6b45'], [70, 9, 22, '#c8321f'], [80, 8, 28, '#1d4f9c']]],
    [138, [[12, 8, 28, '#f3ecdc'], [21, 11, 32, '#c8321f'], [33, 9, 26, '#1b1b1b'], [56, 10, 30, '#1d4f9c'], [67, 9, 24, '#1f6b45'], [77, 10, 32, '#e8662a']]],
  ];
  return (
    <svg className={`${P_CLASS} z-3 block`} style={at([82, 63.5, 17], [86, 55, 8])} viewBox="0 0 100 190" aria-hidden="true">
      <rect x="2" y="2" width="96" height="186" fill="#8a5832" /><rect x="7" y="7" width="86" height="176" fill="#5f3b1f" />
      <g fill="#9a643a">{[46, 92, 138].map((y) => <rect key={y} x="2" y={y} width="96" height="5" />)}</g>
      {rows.flatMap(([base, books]) => books.map(([x, w, h, c]) => <rect key={`${base}-${x}`} x={x} y={base - h} width={w} height={h} fill={c} />))}
      <rect x="12" y="170" width="54" height="10" fill="#1f6b45" /><rect x="16" y="160" width="46" height="10" fill="#f3ecdc" />
      <rect x="14" y="150" width="50" height="10" fill="#c8321f" /><circle cx="78" cy="170" r="9" fill="#d9d5cc" />
    </svg>
  );
}

export function Sofa() {
  return (
    <svg className={`${Q_CLASS} z-4 block`} style={atQ([0.5, 14.8, 31], [9, 16, 17])} viewBox="0 0 260 150" aria-hidden="true">
      <ellipse cx="130" cy="142" rx="124" ry="7" fill="rgba(0,0,0,.28)" />
      <rect x="34" y="6" width="192" height="92" rx="40" fill="#a94e24" />
      <g stroke="#85391a" strokeWidth="2" fill="none" opacity=".7"><path d="M80 20 Q84 50 80 84" /><path d="M130 14 Q134 50 130 90" /><path d="M180 20 Q176 50 180 84" /></g>
      <rect x="14" y="74" width="232" height="52" rx="24" fill="#c6652f" />
      <rect x="0" y="48" width="52" height="82" rx="24" fill="#b2562a" /><rect x="208" y="48" width="52" height="82" rx="24" fill="#b2562a" />
      <path d="M20 88 Q26 60 40 58" stroke="#e08a55" strokeWidth="3" fill="none" opacity=".6" />
      <rect x="22" y="126" width="6" height="14" fill="#8d9296" /><rect x="232" y="126" width="6" height="14" fill="#8d9296" />
    </svg>
  );
}
