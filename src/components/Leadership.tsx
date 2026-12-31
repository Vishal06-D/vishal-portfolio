import type { CSSProperties } from 'react';
import { Users } from 'lucide-react';
import Section from './Section';

export default function Leadership() {
  return (
    <Section id="leadership" title="Leadership & Responsibility" alt>
      <article
        className="reveal-item group card card-hover flex flex-col gap-5 p-6 sm:flex-row sm:p-8"
        style={{ '--delay': '110ms' } as CSSProperties}
      >
        <span className="icon-box group-hover:border-lavender/70 group-hover:bg-lavender/20">
          <Users className="size-5 transition-transform duration-200 ease-out group-hover:scale-110" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-bold transition-colors duration-200 group-hover:text-pale">Department Secretary – Electronics and Communication Engineering</h3>
          <p className="font-bold text-lavender">2025–2026</p>
          <ul className="mt-4 space-y-2 leading-relaxed text-muted">
            <li className="bullet">Improved communication among students, faculty and other involved parties through participation in departmental activities.</li>
            <li className="bullet">Gained practical experience in planning, organizing and managing time in an academic environment.</li>
          </ul>
        </div>
      </article>
    </Section>
  );
}
