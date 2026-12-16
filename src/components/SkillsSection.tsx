import { useState } from 'react';
import {
  CAPABILITIES,
  CAPABILITY_FILTERS,
  type CapabilityGroup,
} from '@/content';
import { Split } from '@/lib/motion';

const SkillsSection = () => {
  const [activeFilter, setActiveFilter] = useState<CapabilityGroup>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? CAPABILITIES
      : CAPABILITIES.filter((item) => item.group === activeFilter);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20 md:py-28 section-rule">
      <div className="container mx-auto px-4 md:px-6 space-y-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--page-line)] pb-4">
          <span className="section-kicker">03 / Capabilities</span>
          <span className="font-mono text-xs text-muted-foreground">
            Filterable Stack Index
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Split
            text="Tools & cloud capabilities I work with."
            as="h2"
            className="text-3xl md:text-4xl font-bold leading-[1.08] text-foreground max-w-xl"
          />

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter capabilities by domain"
          >
            {CAPABILITY_FILTERS.map((filter) => {
              const pressed = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3 py-1.5 rounded text-xs font-mono border transition-colors ${
                    pressed
                      ? 'bg-[var(--page-accent)] text-[#0b0f14] border-[var(--page-accent)] font-semibold'
                      : 'bg-[var(--bg-2)] text-[var(--fg-2)] border-[var(--page-line)] hover:border-[var(--page-accent)] hover:text-foreground'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dense Hairline Matrix */}
        <div
          className="border-t border-[var(--page-line)] divide-y divide-[var(--page-line)]"
          data-reveal=""
        >
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="py-6 grid md:grid-cols-12 gap-4 md:gap-6 items-start"
            >
              <div className="md:col-span-4 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-[var(--page-accent)] tabular-nums">
                    {category.index}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                </div>
                {category.badge && (
                  <span className="inline-block px-2 py-0.5 rounded bg-[var(--bg-2)] border border-[var(--page-line)] font-mono text-xs text-[var(--accent-2)]">
                    {category.badge}
                  </span>
                )}
              </div>

              <p className="md:col-span-4 text-sm text-[var(--fg-2)] leading-relaxed">
                {category.summary}
              </p>

              <ul
                role="list"
                className="md:col-span-4 flex flex-wrap gap-2"
              >
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="px-2.5 py-1 rounded bg-[var(--bg-2)] border border-[var(--page-line)] font-mono text-xs text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
