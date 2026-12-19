import { SKILL_GROUPS } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-line/80 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
              04 · Technical Skills
            </p>
            <h2 className="mt-3 font-serif text-4xl text-bone sm:text-6xl">
              Tools grouped by <span className="italic text-sand">how they are used.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ash">
            No arbitrary percentage bars. Items marked <span className="text-copper">EDIT</span> are
            candidates to confirm against your latest repositories.
          </p>
        </div>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-sand">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5 md:col-span-8">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-2 border border-line bg-surface px-3.5 py-1.5 text-sm text-bone"
                  >
                    <span>{item.name}</span>
                    {item.status === 'editable' && (
                      <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-copper">
                        EDIT
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
