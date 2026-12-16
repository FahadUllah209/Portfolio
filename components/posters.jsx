import Link from 'next/link';
import Frame from './Frame';
import { Title, Small, Text } from './type';
import { profile, projects } from '@/data/profile';
import { LinkedInLogo, GitHubMark, PaintingArt, MusicArt } from './icons';

const projectHref = (p) => `/projects#${p.slug}`;
const ext = { target: '_blank', rel: 'noopener noreferrer' };
const dot = (c, s = '1.4em') => <i className="block rounded-full" style={{ width: s, height: s, background: c }} />;

export function ProjectOne() {
  const p = projects[0];
  return (
    <Frame as={Link} href={projectHref(p)} interactive pos={[[0.27, 27.69, 31.52, 25.42], [3, 7, 14, 36]]} className="bg-cream p-[1.2em]!">
      <svg viewBox="0 0 100 70" preserveAspectRatio="xMidYMid slice" className="block min-h-0 w-full flex-1">
        <rect width="100" height="70" fill="#2056b0" /><ellipse cx="40" cy="20" rx="26" ry="8" fill="#e8472a" />
        <path d="M0 46 L22 28 L30 36 L48 22 L68 40 L100 32 V56 H0Z" fill="#2c3a55" /><path d="M0 54 H100 V70 H0Z" fill="#1b63c8" />
      </svg>
      <div><Small>Project</Small><Title size="2.6em">{p.title}</Title><Text>{p.desc}</Text></div>
    </Frame>
  );
}

export function ProjectTwo() {
  const p = projects[1];
  return (
    <Frame as={Link} href={projectHref(p)} interactive pos={[[67.53, 19.73, 16.71, 12.52], [77.5, 7, 9, 22]]} className="bg-cream">
      <svg viewBox="0 0 100 80" className="block min-h-0 w-full flex-1 bg-poster-green">
        <path d="M50 70 C10 44 12 14 34 14 C44 14 50 22 50 26 C50 22 56 14 66 14 C88 14 90 44 50 70Z" fill="#f3ecdc" />
      </svg>
      <Title size="1.9em">{p.title}</Title>
    </Frame>
  );
}

export function ProjectThree() {
  const p = projects[2];
  return (
    <Frame as={Link} href={projectHref(p)} interactive pos={[[0, 12.75, 13.32, 11.76], [19, 33, 7.5, 17]]} className="bg-poster-red text-cream">
      <Small>Project</Small><Title>{p.title}</Title>
    </Frame>
  );
}

export function LinkedIn() {
  return (
    <Frame as="a" href={profile.linkedin} {...ext} interactive pos={[[17.12, 12.37, 16.71, 12.52], [18.5, 7, 9, 22]]} className="bg-[#0a66c2] text-white">
      <LinkedInLogo className="mx-auto block w-[60%]" />
      <div><Title size="2.1em">LinkedIn</Title><Small>Let&rsquo;s connect</Small></div>
    </Frame>
  );
}

export function Hero() {
  return (
    <Frame pos={[[37.5, 11.76, 25.95, 20.18], [29, 5, 15.5, 36]]} className="bg-poster-orange">
      <span />
      <div>
        <h1 className="m-0 font-heading uppercase leading-[.95]" style={{ fontSize: 'max(16px, 6.1em)' }}>Fahad<br />Ullah</h1>
        <svg viewBox="0 0 300 40" preserveAspectRatio="none" className="my-[.6em] block h-[3.2em] w-full">
          <path d="M0 28 C40 0 80 0 110 20 S180 40 220 18 S280 0 300 14" fill="none" stroke="#1b1b1b" strokeWidth="7" />
        </svg>
        <Text><b>{profile.roles[0]}</b>, {profile.roles[1]} &amp; {profile.roles[2]}.</Text>
      </div>
    </Frame>
  );
}

export function GitHub() {
  return (
    <Frame as="a" href={profile.github} {...ext} interactive pos={[[67.39, 4.02, 16.85, 12.75], [46, 6, 9, 22]]} className="bg-ink text-cream">
      <GitHubMark className="block size-[4.2em]" />
      <Title size="2.6em">Read<br />the code.</Title><Text>GitHub</Text>
    </Frame>
  );
}

export function Music() {
  return (
    <Frame pos={[[89.47, 6.68, 10.6, 11.53], [69.5, 6, 6.5, 15.5]]} border="border-ink" className="bg-cream">
      <MusicArt /><Title size="1.7em">Music</Title>
    </Frame>
  );
}

export function HireMe() {
  return (
    <Frame as="a" href={`mailto:${profile.email}`} interactive pos={[[87.36, 19.88, 12.64, 12.52], [88, 6, 8, 18]]} className="bg-ink text-cream">
      <i className="block h-[2.2em] w-full bg-poster-red" /><Title size="2.3em">Hire<br />me</Title>
    </Frame>
  );
}

export function Painting() {
  return (
    <Frame pos={[[79.48, 34.52, 17.26, 12.37], [70, 31, 10, 20]]} className="bg-white">
      <PaintingArt /><Title size="1.5em">Travel</Title>
    </Frame>
  );
}

export function Education() {
  return (
    <Frame pos={[[42.26, 48.41, 19.02, 14.72], [40, 43, 11.5, 17]]} className="bg-poster-red text-cream">
      <Title size="1.7em">{profile.education.school}</Title><Text>{profile.education.degree}</Text>
    </Frame>
  );
}

export function Resume() {
  return (
    <Frame as="a" href={profile.resume} interactive pos={[[65.62, 47, 11.28, 7.82], [46, 31, 7, 11]]} className="bg-ink text-cream">
      {dot('#c8321f', '1.8em')}<Title size="1.7em">Résumé</Title>
    </Frame>
  );
}

export function Contact() {
  return (
    <Frame as="a" href={`mailto:${profile.email}`} interactive pos={[[79.48, 48.33, 18.61, 13.96], [81.5, 31, 10.5, 20]]} className="bg-poster-red text-cream">
      <Small>Email</Small><Title size="2.5em">Say<br />hello</Title><Text className="break-all">{profile.email}</Text>
    </Frame>
  );
}
