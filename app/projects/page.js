import Link from 'next/link';
import { projects } from '@/data/profile';

export const metadata = { title: 'Projects – Fahad Ullah' };

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link href="/" className="text-sm font-semibold underline">← Back to the wall</Link>
      <h1 className="mt-6 font-heading text-5xl uppercase">Projects</h1>
      <div className="mt-10 grid gap-6">
        {projects.map((p) => (
          <article key={p.slug} id={p.slug} className="scroll-mt-8 border-8 border-wood bg-cream p-6 shadow-lg target:border-poster-red">
            <h2 className="font-heading text-2xl">{p.title}</h2>
            <p className="mt-2">{p.desc}</p>
            <ul className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
              {p.stack.map((s) => <li key={s} className="border-2 border-ink px-2 py-0.5">{s}</li>)}
            </ul>
            <div className="mt-4 flex gap-4 text-sm font-semibold underline">
              <a href={p.live}>Live</a><a href={p.repo}>Code</a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
