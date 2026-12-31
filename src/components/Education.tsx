import type { CSSProperties } from 'react';
import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolio';
import Section from './Section';

export default function Education() {
  return (
    <Section id="education" title="Education" alt>
      <div className="relative pl-6 sm:pl-10">
        <span aria-hidden="true" className="timeline-line absolute inset-y-2 left-0 w-0.5 bg-gradient-to-b from-lavender via-purple to-line" />
        <ol className="space-y-5">
          {education.map((item, idx) => (
            <li
              key={item.title}
              className="reveal-item relative"
              style={{ '--delay': `${110 + idx * 90}ms` } as CSSProperties}
            >
              <span aria-hidden="true" className="timeline-dot absolute top-8 -left-[31px] size-4 rounded-full border-4 border-charcoal bg-lavender sm:-left-[47px]" />
              <div className="group card card-hover flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
                <span className="icon-box group-hover:border-lavender/70 group-hover:bg-lavender/20">
                  <GraduationCap className="size-5 transition-transform duration-200 ease-out group-hover:scale-110" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold transition-colors duration-200 group-hover:text-pale">{item.title}</h3>
                  {item.field && <p className="text-pale">{item.field}</p>}
                  <p className="text-muted">{item.school}</p>
                </div>
                <div className="sm:text-right">
                  <p className="font-bold text-lavender">{item.years}</p>
                  <p className="text-sm text-muted">{item.score}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
