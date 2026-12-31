import { useEffect, useRef, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import type { Project } from '../data/portfolio';

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <h4 className="mb-2 font-bold text-lavender">{title}</h4>
    <div className="leading-relaxed text-muted">{children}</div>
  </div>
);

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-1.5">{items.map((item) => <li key={item} className="bullet">{item}</li>)}</ul>
);

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const timerRef = useRef<number | null>(null);
  const [closing, setClosing] = useState(false);

  // Native <dialog> provides focus trapping, Escape support and focus restore.
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const close = () => {
    if (closing || !ref.current?.open) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      ref.current.close();
      return;
    }
    setClosing(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      ref.current?.close();
    }, 200);
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === ref.current && close()}
      aria-labelledby="modal-title"
      className={`project-modal m-auto max-h-[90dvh] w-[min(56rem,calc(100%-1.5rem))] overflow-y-auto rounded-2xl border border-lavender/50 bg-card p-0 text-ink shadow-[0_24px_80px_-20px_rgb(185_154_255/0.35)] ${closing ? 'is-closing' : ''}`}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-card/95 px-5 py-4 backdrop-blur-sm sm:px-7">
        <h3 id="modal-title" className="text-lg font-extrabold sm:text-xl">{project.title}</h3>
        <button
          type="button"
          className="icon-box hover:scale-105 hover:border-lavender hover:bg-lavender/20 active:scale-95"
          onClick={close}
          aria-label="Close project details"
        >
          <X aria-hidden="true" />
        </button>
      </div>
      <div className="space-y-6 p-5 sm:p-7">
        <a href={project.image} target="_blank" rel="noopener noreferrer" className="group block">
          <div className="overflow-hidden rounded-xl border border-line bg-plum transition-colors duration-200 group-hover:border-lavender/60">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-auto w-full transition-transform duration-300 ease-out group-hover:scale-[1.015]"
            />
          </div>
          <span className="mt-2 block text-xs text-muted underline decoration-line underline-offset-4 transition-colors duration-200 group-hover:text-lavender group-hover:decoration-lavender">
            Open full-size image
          </span>
        </a>
        <Block title="Project Overview">{project.summary}</Block>
        <div className="grid gap-6 sm:grid-cols-2">
          <Block title="Problem Addressed">{project.problem}</Block>
          <Block title="Objective">{project.objective}</Block>
        </div>
        <Block title="Technologies Used">
          <ul className="flex flex-wrap gap-2">{project.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
        </Block>
        <Block title="Implementation Details"><List items={project.implementation} /></Block>
        <div className="grid gap-6 sm:grid-cols-2">
          <Block title="Key Features"><List items={project.features} /></Block>
          <Block title="Learning Outcomes"><List items={project.outcomes} /></Block>
        </div>
        <Block title="Practical Application">{project.value}</Block>
      </div>
    </dialog>
  );
}
