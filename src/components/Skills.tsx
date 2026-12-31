import type { CSSProperties, MouseEvent } from 'react';
import { Bot, CircleCheck, Code, Cpu, Database, Globe, Server, Terminal, Workflow, Wrench } from 'lucide-react';
import { skillGroups } from '../data/portfolio';
import Section from './Section';

const icons = { code: Code, cpu: Cpu, server: Server, bot: Bot, workflow: Workflow, database: Database, globe: Globe, wrench: Wrench, terminal: Terminal, check: CircleCheck };

const finePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function handleTiltMove(e: MouseEvent<HTMLElement>) {
  if (!finePointer()) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  const rotateY = x * 6.5;
  const rotateX = -y * 6.5;
  el.style.transform = `perspective(700px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
}

function handleTiltLeave(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform = '';
}

export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {skillGroups.map((group, idx) => {
          const Icon = icons[group.icon];
          return (
            <div
              key={group.title}
              className="reveal-item flex"
              style={{ '--delay': `${Math.min(idx, 9) * 55}ms` } as CSSProperties}
            >
              <article
                className="group card skill-card flex-1 p-5"
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltLeave}
              >
                <span className="icon-box group-hover:border-lavender/70 group-hover:bg-lavender/20">
                  <Icon className="size-5 transition-transform duration-200 ease-out group-hover:scale-110" aria-hidden="true" />
                </span>
                <h3 className="mt-4 mb-3 font-bold transition-colors duration-200 group-hover:text-pale">{group.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => <li key={skill} className="tag">{skill}</li>)}
                </ul>
              </article>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
