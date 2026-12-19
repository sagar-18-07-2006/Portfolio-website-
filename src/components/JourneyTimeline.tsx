import { useState } from 'react';
import { ChevronDown, Lock, Sparkles } from 'lucide-react';
import { TIMELINE_MILESTONES, type TimelineMilestone } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

function MilestoneCard({ item, index }: { item: TimelineMilestone; index: number }) {
  const [expanded, setExpanded] = useState(index === 1 || index === 5);
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.12);
  const isLeft = index % 2 === 0;

  const statusBadge =
    item.status === 'ongoing'
      ? { label: 'Ongoing', cls: 'border-copper/60 bg-copper/15 text-sand' }
      : { label: item.status === 'completed' ? 'Completed' : 'Foundation', cls: 'border-line bg-surfaceAlt text-ash' };

  return (
    <div
      ref={ref}
      className={`reveal-item ${isVisible ? 'is-visible' : ''} relative grid grid-cols-1 items-start gap-6 md:grid-cols-12`}
    >
      <div className={`md:col-span-5 ${isLeft ? 'md:pr-8' : 'md:order-3 md:pl-8'}`}>
        <article className="border border-line bg-surface p-6 transition-colors hover:border-sand/45">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 pb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand">
              {item.period}
            </span>
            <span
              className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${statusBadge.cls}`}
            >
              {statusBadge.label}
            </span>
          </div>

          <h3 className="mt-4 font-serif text-2xl text-bone sm:text-3xl">{item.title}</h3>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ash">
            {item.subtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#c7c5bc]">{item.summary}</p>

          {item.overlapNote && (
            <p className="mt-3 flex items-start gap-2 border-l-2 border-copper/60 pl-3 text-xs text-ash">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
              <span>{item.overlapNote}</span>
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="border border-line/90 bg-obsidian/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ash"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-sand hover:text-bone"
          >
            <span>{expanded ? 'Hide details' : 'Expand details'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {expanded && (
            <div className="mt-4 border-t border-line/80 pt-4 text-sm text-[#b9b7ae]">
              <ul className="space-y-2">
                {item.details.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sand" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              {item.privacyNote && (
                <p className="mt-3 flex items-start gap-2 border border-line bg-obsidian/80 p-3 font-mono text-[11px] text-ash">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                  <span>{item.privacyNote}</span>
                </p>
              )}
            </div>
          )}
        </article>
      </div>

      <div className="relative flex items-center justify-start md:col-span-2 md:order-2 md:justify-center md:pt-7">
        <div className="relative z-10 flex items-center gap-3 md:flex-col md:gap-1.5">
          <span
            className={`flex h-4 w-4 items-center justify-center rounded-full border ${
              item.status === 'ongoing'
                ? 'border-copper bg-copper/25'
                : 'border-sand/70 bg-obsidian'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.status === 'ongoing' ? 'bg-copper' : 'bg-sand'
              }`}
            />
          </span>
          <span className="border border-line bg-obsidian px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-bone">
            {item.yearLabel}
          </span>
        </div>
      </div>

      <div className={`hidden md:col-span-5 md:block ${isLeft ? 'md:order-3' : 'md:order-1'}`} />
    </div>
  );
}

export function JourneyTimeline() {
  return (
    <section id="journey" className="border-b border-line/80 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
              01 · My Journey
            </p>
            <h2 className="mt-3 font-serif text-4xl text-bone sm:text-6xl">
              A continuous path, <span className="italic text-sand">not a static resume.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ash">
            Starts in 2024. Preserves real overlaps across institutional web work, competitive
            programming, open-source sprints, and exploratory research.
          </p>
        </div>

        <div className="relative mt-16">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 1200"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-2 hidden h-full w-24 -translate-x-1/2 md:left-1/2 md:block"
          >
            <path
              d="M60 0 C 18 140, 102 260, 60 400 C 18 540, 102 680, 60 820 C 18 960, 102 1080, 60 1200"
              fill="none"
              stroke="rgba(212, 169, 106, 0.28)"
              strokeWidth="1.5"
              strokeDasharray="5 6"
            />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[7px] w-px bg-line md:hidden"
          />

          <div className="space-y-12 md:space-y-16">
            {TIMELINE_MILESTONES.map((item, idx) => (
              <MilestoneCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
