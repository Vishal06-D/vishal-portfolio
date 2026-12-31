import type { CSSProperties } from 'react';
import { Briefcase } from 'lucide-react';
import { experience } from '../data/portfolio';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="experience" title="Professional Experience" alt>
      <div className="relative pl-6 sm:pl-10">
        <span aria-hidden="true" className="timeline-line absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-lavender via-purple to-line" />
        <span aria-hidden="true" className="timeline-dot absolute top-8 -left-[7px] size-4 rounded-full border-4 border-charcoal bg-lavender" />
        <article
          className="reveal-item group card card-hover p-6 sm:p-8"
          style={{ '--delay': '140ms' } as CSSProperties}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-4">
              <span className="icon-box hidden sm:grid group-hover:border-lavender/70 group-hover:bg-lavender/20">
                <Briefcase className="size-5 transition-transform duration-200 ease-out group-hover:scale-110" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-2xl font-extrabold">{experience.role}</h3>
                <p className="mt-1 font-bold text-lavender">{experience.company}</p>
              </div>
            </div>
            <p className="tag border-lavender/40">{experience.dates}</p>
          </div>
          <ul className="mt-6 space-y-3 leading-relaxed text-muted">
            {experience.points.map((point, idx) => (
              <li
                key={point}
                className="reveal-item bullet"
                style={{ '--delay': `${200 + idx * 45}ms` } as CSSProperties}
              >
                {point}
              </li>
            ))}
          </ul>
          <ul aria-label="Tools used" className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6">
            {experience.tools.map((tool) => <li key={tool} className="tag">{tool}</li>)}
          </ul>
        </article>
      </div>
    </Section>
  );
}
