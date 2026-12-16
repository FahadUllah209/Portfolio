'use client';
import { useEffect, useState } from 'react';
import { P_CLASS, at } from '@/lib/layout';

export default function Clock() {
  const [t, setT] = useState(null);
  useEffect(() => {
    const tick = () => setT(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const h = t ? t.getHours() % 12 : 0, m = t ? t.getMinutes() : 0, s = t ? t.getSeconds() : 0;
  const rot = (d) => `rotate(${d} 100 100)`;

  return (
    <div className={`${P_CLASS} z-1 aspect-square drop-shadow-[.4em_.8em_.8em_rgba(0,0,0,.35)]`}
      style={at([42.93, 33.99, 21.74], [57.5, 9, 10])} role="img" aria-label="Wall clock showing the current time">
      <svg viewBox="0 0 200 200" className="block w-full">
        <circle cx="100" cy="100" r="97" fill="#c8321f" />
        <circle cx="100" cy="100" r="83" fill="#f3ecdc" />
        <g stroke="#1b1b1b">
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180, l = i % 3 ? 8 : 14;
            return <line key={i} strokeWidth={i % 3 ? 2 : 4}
              x1={100 + Math.sin(a) * (79 - l)} y1={100 - Math.cos(a) * (79 - l)}
              x2={100 + Math.sin(a) * 79} y2={100 - Math.cos(a) * 79} />;
          })}
        </g>
        <line x1="100" y1="100" x2="100" y2="58" stroke="#1b1b1b" strokeWidth="6" strokeLinecap="round" transform={rot(h * 30 + m / 2)} />
        <line x1="100" y1="100" x2="100" y2="34" stroke="#1b1b1b" strokeWidth="4" strokeLinecap="round" transform={rot(m * 6 + s / 10)} />
        <line x1="100" y1="112" x2="100" y2="26" stroke="#c8321f" strokeWidth="2" transform={rot(s * 6)} />
        <circle cx="100" cy="100" r="5" fill="#c8321f" />
      </svg>
    </div>
  );
}
