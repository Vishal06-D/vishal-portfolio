import { useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import ProjectModal from './ProjectModal';
import Section from './Section';

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <Section id="projects" title="Featured Projects">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            className="reveal-item flex"
            style={{ '--delay': `${100 + idx * 120}ms` } as CSSProperties}
          >
            <article className="group card card-hover flex flex-1 flex-col overflow-hidden">
              <div className="relative aspect-[7/2] w-full overflow-hidden border-b border-line bg-plum">
                <img
                  src={project.image}
                  width={project.imageSize[0]}
                  height={project.imageSize[1]}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-purple/15 via-transparent to-lavender/15 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-extrabold transition-colors duration-200 group-hover:text-pale">{project.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
                <ul aria-label="Technologies" className="mt-5 mb-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => <li key={tag} className="tag">{tag}</li>)}
                </ul>
                <button
                  type="button"
                  className="btn btn-outline group/btn mt-auto self-start"
                  onClick={() => setSelected(project)}
                  aria-haspopup="dialog"
                >
                  View Details
                  <ArrowUpRight className="size-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
                  <span className="sr-only">: {project.title}</span>
                </button>
              </div>
            </article>
          </div>
        ))}
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </Section>
  );
}
