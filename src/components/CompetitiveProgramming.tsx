import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

const METRICS = [
  {
    platform: 'LeetCode',
    value: '1809',
    label: 'Contest Rating',
    note: 'Started DSA journey June 2026',
    url: 'https://leetcode.com/u/sagar_maheshwari_17/',
  },
  {
    platform: 'Codeforces',
    value: '1335',
    label: 'Rating',
    note: 'Problem solving & timed rounds',
    url: 'https://codeforces.com/profile/sagar_maheshwari_17',
  },
  {
    platform: 'Practice Volume',
    value: '~440',
    label: 'LeetCode & Codeforces Problems Solved',
    note: 'Subject to live profile verification',
    url: 'https://leetcode.com/u/sagar_maheshwari_17/',
  },
];

export function CompetitiveProgramming() {
  return (
    <section id="cp" className="border-b border-line/80 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
              05 · Competitive Programming
            </p>
            <h2 className="mt-3 font-serif text-4xl text-bone sm:text-6xl">
              Algorithmic <span className="italic text-sand">discipline.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ash">
            Snapshots recorded from verified profile notes — no fabricated contest ranks.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {METRICS.map((m) => (
            <div
              key={m.platform}
              className="flex flex-col justify-between border border-line bg-surface p-7"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ash">
                  {m.platform}
                </p>
                <p className="mt-4 font-serif text-6xl tracking-tight text-bone">{m.value}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-sand">
                  {m.label}
                </p>
                <p className="mt-3 text-xs text-ash">{m.note}</p>
              </div>
              <a
                href={m.url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-bone hover:text-sand"
              >
                Open profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
