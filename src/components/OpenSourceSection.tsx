import { ArrowUpRight, GitPullRequest } from 'lucide-react';
import { OSS_CONTRIBUTIONS, SITE_CONFIG } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function OpenSourceSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.1);

  return (
    <section
      ref={ref}
      id="open-source"
      className="border-b border-line/80 py-24 sm:py-28"
    >
      <div className={`reveal-item ${isVisible ? 'is-visible' : ''} mx-auto max-w-6xl px-6`}>
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
              02 · Open Source Contributions
            </p>
            <h2 className="mt-3 font-serif text-4xl text-bone sm:text-6xl">
              External repositories &amp; <span className="italic text-sand">workflow craft.</span>
            </h2>
          </div>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-sand/40 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-sand transition-colors hover:bg-sand/10"
          >
            GitHub Profile
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ash">
          Curated contribution candidates sourced from public GitHub activity (excluding personal
          repository maintenance). PR numbers and merge statuses are marked for direct verification
          against the upstream repositories.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {OSS_CONTRIBUTIONS.map((item) => (
            <article
              key={item.repo}
              className="group flex flex-col justify-between border border-line bg-surface p-6 transition-colors hover:border-sand/50"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-bone">
                    <GitPullRequest className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                    <span className="font-medium">{item.repo}</span>
                  </div>
                  <span className="border border-line bg-obsidian px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ash">
                    {item.area}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#c7c5bc]">{item.summary}</p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ash">
                  {item.prNumber ? `PR #${item.prNumber}` : 'PR # pending verification'} ·{' '}
                  {item.status}
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-sand group-hover:text-bone"
                >
                  Inspect Repo
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
