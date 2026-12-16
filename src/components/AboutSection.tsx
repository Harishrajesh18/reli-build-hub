import { PROFILE, STATS } from '@/content';
import { Split } from '@/lib/motion';

const AboutSection = () => {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 md:py-28 section-rule">
      <div className="container mx-auto px-4 md:px-6 space-y-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--page-line)] pb-4">
          <span className="section-kicker">01 / Profile</span>
          <span className="font-mono text-xs text-muted-foreground">
            Primary Platform: Amazon Web Services
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <Split
              text="Focused on AWS reliability, clean operations, and practical automation."
              as="h2"
              className="text-3xl md:text-4xl font-bold leading-[1.08] text-foreground"
            />
          </div>

          <div className="lg:col-span-7 space-y-8" data-reveal="">
            <p className="text-base md:text-lg text-[var(--fg-2)] leading-relaxed max-w-[60ch]">
              {PROFILE.statement}
            </p>

            {/* Hairline Stat Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-[var(--page-line)] rounded-lg overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[var(--page-line)] bg-[var(--bg-2)]">
              {STATS.map((stat) => (
                <div key={stat.label} className="p-4">
                  <div className="text-xl md:text-2xl font-bold font-mono tabular-nums text-[var(--page-accent)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
