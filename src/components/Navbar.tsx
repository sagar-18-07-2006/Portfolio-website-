import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Journey', href: '#journey' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'CP', href: '#cp' },
  { label: 'About', href: '#about' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-obsidian/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-bold tracking-[-0.04em] text-bone"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-copper" aria-hidden="true" />
          <span>SM</span>
          <span className="hidden font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-ash sm:inline">
            / IIITR
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-ash transition-colors hover:text-bone"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-1 border border-sand/40 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-sand transition-colors hover:border-sand hover:bg-sand/10"
          >
            Contact
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center border border-line p-2 text-bone md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-line bg-surface px-6 py-5 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-mono text-xs uppercase tracking-[0.16em] text-ash hover:text-bone"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.16em] text-sand"
            >
              Contact →
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs uppercase tracking-[0.16em] text-bone"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
