import type { ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

interface Props { id: string; title: string; alt?: boolean; children: ReactNode }

export default function Section({ id, title, alt, children }: Props) {
  const { ref, visible } = useInView<HTMLDivElement>({ rootMargin: '0px 0px -60px 0px' });

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-20 sm:py-24 ${alt ? 'border-y border-line/50 bg-charcoal' : ''}`}>
      <div ref={ref} className={`wrap ${visible ? 'is-visible' : ''}`}>
        <h2 id={`${id}-title`} className="reveal-heading text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
        <div aria-hidden="true" className="reveal-divider mt-4 mb-10 h-1 w-16 rounded-full bg-gradient-to-r from-lavender to-purple" />
        {children}
      </div>
    </section>
  );
}
