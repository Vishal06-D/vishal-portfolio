import type { CSSProperties } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';
import { profile } from '../data/portfolio';
import AnimatedLeaves from './AnimatedLeaves';
import DownloadCv from './DownloadCv';
import SocialLinks from './SocialLinks';

const particles: Array<{ className: string; style: CSSProperties }> = [
  { className: 'top-[20%] left-[12%] size-1.5 bg-lavender/40', style: { '--dur': '11s', '--delay': '0s', '--dx': '18px', '--dy': '-22px', '--p-opacity': '0.32' } as CSSProperties },
  { className: 'top-[36%] left-[42%] size-1.5 bg-pale/30 blur-[1px]', style: { '--dur': '15s', '--delay': '-3s', '--dx': '-14px', '--dy': '20px', '--p-opacity': '0.26' } as CSSProperties },
  { className: 'top-[74%] left-[20%] size-1 bg-lavender/45', style: { '--dur': '13s', '--delay': '-5s', '--dx': '16px', '--dy': '-16px', '--p-opacity': '0.28' } as CSSProperties },
];

const delay = (ms: number): CSSProperties => ({ '--delay': `${ms}ms` } as CSSProperties);

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-plum">
      {/* Full-screen background photograph — native asset, zero filters or artificial edits */}
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-30 w-full max-w-[1920px] overflow-hidden">
        <img
          src={heroBg}
          width={1024}
          height={576}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-[84%_20%] sm:object-[78%_22%] lg:object-[78%_center] select-none"
        />
      </div>

      {/* Carefully balanced Midnight Plum scrim: dark left for text, transparent right for natural portrait */}
      <div
        aria-hidden="true"
        className="hero-scrim pointer-events-none absolute inset-0 -z-20"
      />
      <div
        aria-hidden="true"
        className="hero-edge-fade pointer-events-none absolute inset-0 -z-20"
      />

      {/* Subtle ambient dust particles (left side only) & natural animated leaves */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {particles.map((p, i) => (
          <span key={i} className={`ambient-particle absolute rounded-full ${p.className}`} style={p.style} />
        ))}
      </div>
      <AnimatedLeaves />

      {/* Foreground Hero content */}
      <div className="wrap relative z-0 flex min-h-[calc(100svh-4rem)] items-center py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="hero-enter mb-3 text-base font-semibold text-lavender" style={delay(0)}>Hello, I'm</p>
          <h1 className="hero-enter text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-6xl" style={delay(90)}>
            Vishal <span className="gradient-text">Dhanasekaran</span>
          </h1>
          <p className="hero-enter mt-5 max-w-2xl text-lg font-semibold text-pale sm:text-xl" style={delay(190)}>{profile.headline}</p>
          <p className="hero-enter mt-4 max-w-xl leading-relaxed text-muted" style={delay(280)}>
            I build practical technology solutions with a foundation in software development, testing and automation. Interested in developing reliable applications, improving software quality and exploring AI-driven technologies.
          </p>
          <p className="hero-enter mt-4 flex items-center gap-2 text-sm text-muted" style={delay(350)}>
            <MapPin className="size-4 text-lavender" aria-hidden="true" /> {profile.location}
          </p>
          <div className="hero-enter mt-8 flex flex-wrap gap-3" style={delay(420)}>
            <a href="#projects" className="btn btn-primary group">
              Explore My Work
              <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <DownloadCv />
          </div>
          <div className="hero-enter" style={delay(500)}>
            <SocialLinks className="mt-7" />
          </div>
        </div>
      </div>
    </section>
  );
}
