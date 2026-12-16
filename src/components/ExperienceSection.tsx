import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '@/content';
import { Split } from '@/lib/motion';

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 md:py-28 section-rule blueprint-grid"
    >
      <div className="container mx-auto px-4 md:px-6 space-y-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--page-line)] pb-4">
          <span className="section-kicker">04 / Experience</span>
          <span className="font-mono text-xs text-muted-foreground">
            Production Cloud Support &amp; DevOps
          </span>
        </div>

        <Split
          text="Production work history."
          as="h2"
          className="text-3xl md:text-4xl font-bold leading-[1.08] text-foreground"
        />

        <div className="space-y-6" data-reveal="">
          {EXPERIENCE.map((exp) => (
            <article
              key={`${exp.company}-${exp.period}`}
              className="blueprint-panel p-6 md:p-8 grid lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-4 space-y-3 border-b lg:border-b-0 lg:border-r border-[var(--page-line)] pb-5 lg:pb-0 lg:pr-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--page-accent)] uppercase">
                    <Briefcase className="w-3.5 h-3.5" />
                    {exp.company}
                  </span>
                  {exp.current && (
                    <span className="px-2.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 font-mono text-xs text-emerald-300">
                      Current
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-foreground">{exp.title}</h3>

                <div className="space-y-1.5 text-xs font-mono text-muted-foreground pt-1">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[var(--page-accent)]" />
                    <span className="tabular-nums">{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[var(--page-accent)]" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <ul role="list" className="lg:col-span-8 space-y-3">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm md:text-base text-[var(--fg-2)] leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[var(--page-accent)] mt-2.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
