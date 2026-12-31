import type { CSSProperties } from 'react';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import { profile } from '../data/portfolio';
import Section from './Section';

const facts = [
  { label: 'Degree', value: 'B.E. Electronics and Communication Engineering', Icon: GraduationCap },
  { label: 'Graduation', value: '2026', Icon: Calendar },
  { label: 'Location', value: profile.location, Icon: MapPin },
  { label: 'Career Interests', value: 'Software Development and Software Testing', Icon: Briefcase },
];

export default function About() {
  return (
    <Section id="about" title="About Me" alt>
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="reveal-item space-y-4 leading-relaxed text-muted" style={{ '--delay': '100ms' } as CSSProperties}>
          <p>I am Vishal Dhanasekaran, an Electronics and Communication Engineering graduate from Nandha College of Technology.</p>
          <p>My technical foundation includes Java, Python, Object-Oriented Programming, Data Structures and SQL, along with practical exposure to software testing, browser automation and application integration.</p>
          <p>During my internship at Smartkeen Technologies Pvt Ltd, I gained experience working with manual testing, Playwright automation, Workato workflows and API integrations in an ERP implementation environment.</p>
          <p>I am also developing my understanding of AI and LLM technologies, with an interest in applying automation and intelligent systems to practical software solutions.</p>
          <p>I am actively interested in opportunities across software development and software testing.</p>
        </div>
        <dl className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {facts.map(({ label, value, Icon }, idx) => (
            <div
              key={label}
              className="reveal-item group card card-hover flex items-center gap-4 p-4"
              style={{ '--delay': `${140 + idx * 75}ms` } as CSSProperties}
            >
              <span className="icon-box group-hover:scale-105 group-hover:border-lavender/70 group-hover:bg-lavender/20">
                <Icon className="size-5 transition-transform duration-200 ease-out group-hover:scale-110" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-xs font-semibold text-muted">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
