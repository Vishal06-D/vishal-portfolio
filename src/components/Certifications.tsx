import type { CSSProperties } from 'react';
import { Award } from 'lucide-react';
import { certifications, course } from '../data/portfolio';
import Section from './Section';

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications & Professional Development">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <h3 className="reveal-item font-bold text-pale" style={{ '--delay': '80ms' } as CSSProperties}>Completed Certifications</h3>
          {certifications.map((c, idx) => (
            <div
              key={c.name}
              className="reveal-item"
              style={{ '--delay': `${130 + idx * 90}ms` } as CSSProperties}
            >
              <div className="group card card-hover flex items-center gap-4 p-5">
                <span className="icon-box group-hover:border-lavender/70 group-hover:bg-lavender/20">
                  <Award className="size-5 transition-transform duration-200 ease-out group-hover:scale-110" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-bold transition-colors duration-200 group-hover:text-pale">{c.name}</p>
                  <p className="text-sm text-muted">{c.issuer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <article
          className="reveal-item group card card-hover p-6"
          style={{ '--delay': '200ms' } as CSSProperties}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-pale">Currently Learning</h3>
            <span className="tag border-lavender/70">In Progress</span>
          </div>
          <p className="mt-4 text-xl font-extrabold">{course.name}</p>
          <p className="text-sm text-muted">Platform: {course.platform}</p>
          <div className="mt-5 flex justify-between text-sm">
            <span className="text-muted">Progress</span>
            <span className="font-bold text-lavender">Approximately {course.progress}%</span>
          </div>
          <div
            role="progressbar"
            aria-label="Course progress"
            aria-valuenow={course.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-2 overflow-hidden rounded-full bg-plum"
          >
            <div
              className="progress-fill h-full rounded-full bg-gradient-to-r from-purple to-lavender shadow-[0_0_12px_rgb(185_154_255/0.55)]"
              style={{ width: `${course.progress}%` }}
            />
          </div>
          <h4 className="mt-6 mb-3 text-sm font-bold">Learning Areas</h4>
          <ul className="flex flex-wrap gap-2">{course.areas.map((a) => <li key={a} className="tag">{a}</li>)}</ul>
        </article>
      </div>
    </Section>
  );
}
