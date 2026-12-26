import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectDiagram } from './ProjectDiagram';

function ProjectCard({ project }: { project: ProjectItem }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="flex flex-col justify-between border border-line bg-surface p-6 transition-colors hover:border-sand/50">
      <div>
        <div className="flex items-center justify-between gap-3 border-b border-line/80 pb-3 font-mono text-[10px] uppercase tracking-[0.16em]">
          <span className="text-sand">{project.category}</span>
          <span className="text-ash">{project.statusLabel}</span>
        </div>

        <h3 className="mt-4 font-serif text-3xl text-bone">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-[#c7c5bc]">{project.shortDescription}</p>

        <div className="mt-5 border border-line/80 bg-obsidian/70 p-2.5">
          <ProjectDiagram type={project.diagramType} />
        </div>

        <div className="mt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
            Individual Contribution
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#d4d2c9]">{project.contribution}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-line bg-obsidian px-2 py-0.5 font-mono text-[10px] text-ash"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-line/80 pt-4">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-sand hover:text-bone"
          >
            <span>{open ? 'Close case study' : 'Case study notes'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          <div className="flex items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-bone hover:text-sand"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-sand hover:text-bone"
              >
                Live
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {open && (
          <div className="mt-4 space-y-2.5 border-t border-line/70 pt-3 text-xs text-ash">
            <ul className="space-y-1.5">
              {project.architectureNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <p className="border-l-2 border-sand/50 pl-2.5 font-mono text-[10px] text-sand/90">
              Scope note: {project.caveat}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-line/80 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
              03 · Featured Projects
            </p>
            <h2 className="mt-3 font-serif text-4xl text-bone sm:text-6xl">
              Selected builds &amp; <span className="italic text-sand">system studies.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ash">
            Personal and research projects kept distinct from the chronological experience timeline.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
