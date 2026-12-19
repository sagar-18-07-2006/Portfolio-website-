import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line/80 py-20 sm:py-28 lg:py-32"
    >
      <div className="editorial-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-end gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-6 inline-flex items-center gap-2.5 border border-line bg-surface/80 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-copper" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand">
              Status · Building backend systems &amp; IIIT Raichur Web Team
            </span>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-ash">
            Sagar Maheshwari
          </p>

          <h1 className="mt-4 font-serif text-5xl leading-[0.98] tracking-[-0.02em] text-bone sm:text-7xl lg:text-[5.5rem]">
            Engineering ideas into{' '}
            <span className="italic text-sand">working software.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#c7c5bc] sm:text-lg">
            I&apos;m an engineering student at IIIT Raichur interested in backend engineering,
            software development, open source, and applied AI. I enjoy understanding how systems
            work and turning ideas into practical solutions.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-bone px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-sand"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              title="Editable placeholder — replace with verified LinkedIn URL"
              className="inline-flex items-center gap-2 border border-line bg-surface px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-bone transition-colors hover:border-sand/60"
            >
              LinkedIn
              {!SITE_CONFIG.linkedinVerified && (
                <span className="border border-copper/50 px-1.5 py-0.5 text-[9px] text-copper">
                  EDIT
                </span>
              )}
            </a>

            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-flex items-center gap-2 border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-ash transition-colors hover:border-bone/50 hover:text-bone"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Contact
            </a>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="animate-slow-drift relative border border-line bg-surface p-5">
            <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
              <span>Cohort · 2028</span>
              <span className="text-copper">2024 → Now</span>
            </div>
            <div className="relative mt-4 flex aspect-[4/3] items-center justify-center overflow-hidden bg-obsidian/70 p-6">
              <img
                src="/bg.webp"
                alt="Editorial developer mark for Sagar Maheshwari"
                loading="eager"
                className="max-h-full w-auto object-contain opacity-90 contrast-110"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-ash">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                Backend · OSS · CP
              </span>
              <a
                href="#journey"
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-sand hover:text-bone"
              >
                Timeline
                <ArrowDown className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-6xl items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.2em] text-ash/80">
        <span>Scroll to explore chronology</span>
        <a href="#journey" className="inline-flex items-center gap-2 hover:text-sand">
          <span>01 / Journey</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
