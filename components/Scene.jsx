'use client';
import { useEffect, useState } from 'react';
import Clock from './Clock';
import { Floor, Glow, Sideboard, Plant, Lamp, Books, Bookshelf, Sofa } from './furniture';
import { ProjectOne, ProjectTwo, ProjectThree, LinkedIn, Hero, GitHub, Music, HireMe, Painting, Education, Resume, Contact } from './posters';

/**
 * The whole wall. The inner box sets font-size to 1% of the scene width, so every
 * `em` inside scales with the screen (tall layout on phones, wide layout on desktop).
 */
export default function Scene() {
  const [off, setOff] = useState(false);

  // remember the lamp, and switch the whole site to dark mode when it is off
  useEffect(() => { if (localStorage.getItem('lamp') === 'off') setOff(true); }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = off ? 'dark' : 'light';
    localStorage.setItem('lamp', off ? 'off' : 'on');
  }, [off]);
  return (
    <main
      data-off={off}
      className="group @container relative aspect-736/1318 w-[min(100vw,calc(var(--avail)*.5584))] wide:aspect-17/10 wide:w-[min(100vw,calc(var(--avail)*1.7))]"
    >
      <div className="absolute inset-0 text-[1cqw] wide:text-[0.55cqw]">
        <Floor />
        <Glow />

        <ProjectOne /><ProjectTwo /><ProjectThree />
        <LinkedIn /><Hero /><GitHub />
        <Music /><HireMe /><Painting />
        <Education /><Resume /><Contact />
        <Clock />

        <Sideboard />
        <Plant />
        <Lamp off={off} onToggle={() => setOff((v) => !v)} />
        <Books />
        <Bookshelf />
        <Sofa />
      </div>
    </main>
  );
}
