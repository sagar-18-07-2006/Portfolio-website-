import { ArrowUpRight, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-line/80 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">06 · About</p>
          <h2 className="mt-3 font-serif text-4xl text-bone">Grounded engineering.</h2>
        </div>
        <div className="space-y-5 md:col-span-8">
          <p className="text-lg leading-relaxed text-[#dad8cf]">
            I&apos;m an engineering student at IIIT Raichur who enjoys building software and
            understanding the systems behind it. My interests lie in backend engineering,
            collaborative development, and practical problem solving. Through institutional web
            development, open-source contributions, and independent projects, I&apos;ve been
            exploring different aspects of software engineering.
          </p>
          <div className="grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                Institution
              </p>
              <p className="mt-1 text-sm text-bone">IIIT Raichur</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                Expected Graduation
              </p>
              <p className="mt-1 text-sm text-bone">2028 (Third Year)</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                Focus Areas
              </p>
              <p className="mt-1 text-sm text-bone">Backend, OSS, Applied AI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactAndFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <section id="contact" className="border-b border-line/80 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="border border-line bg-surface p-8 sm:p-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
              07 · Collaboration &amp; Contact
            </p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl text-bone sm:text-6xl">
              Open to backend roles, <span className="italic text-sand">open-source work,</span>{' '}
              and thoughtful engineering.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ash sm:text-base">
              If you&apos;re building developer tools, APIs, or collaborative systems — or want to
              discuss a project — feel free to reach out.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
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
                className="inline-flex items-center gap-2 border border-line bg-obsidian px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-bone hover:border-sand/60"
              >
                LinkedIn (Editable)
              </a>

              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-2 border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-sand hover:border-sand"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div className="font-mono text-xs text-ash">
            <span className="text-bone">Sagar Maheshwari</span> · {currentYear}
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 font-mono text-xs text-ash">
            <a href="#journey" className="hover:text-bone">Journey</a>
            <a href="#open-source" className="hover:text-bone">Open Source</a>
            <a href="#projects" className="hover:text-bone">Projects</a>
            <a href="#skills" className="hover:text-bone">Skills</a>
            <a href="#cp" className="hover:text-bone">CP</a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sand hover:text-bone"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
