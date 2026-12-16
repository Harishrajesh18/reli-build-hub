import { Award, Calendar, ExternalLink, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '@/content';
import { Split } from '@/lib/motion';

const EducationSection = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 md:py-28 section-rule"
    >
      <div className="container mx-auto px-4 md:px-6 space-y-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--page-line)] pb-4">
          <span className="section-kicker">05 / Education &amp; Verified Credentials</span>
          <span className="font-mono text-xs text-muted-foreground">
            Academic Path &amp; Cloud Badges
          </span>
        </div>

        <Split
          text="Degrees & industry certifications."
          as="h2"
          className="text-3xl md:text-4xl font-bold leading-[1.08] text-foreground"
        />

        <div className="grid lg:grid-cols-12 gap-8" data-reveal="">
          {/* Education Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3 pb-2 border-b border-[var(--page-line)]">
              <GraduationCap className="w-5 h-5 text-[var(--page-accent)]" />
              <h3 className="text-xl font-semibold text-foreground">Education</h3>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="blueprint-panel p-5 space-y-3 hover:border-[var(--page-accent)]/60 transition-colors"
                >
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{edu.degree}</h4>
                    <p className="text-sm text-[var(--page-accent)] font-medium mt-0.5">
                      {edu.field}
                    </p>
                  </div>

                  <p className="text-sm text-[var(--fg-2)]">
                    {edu.institution}, {edu.location}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground tabular-nums">
                      <Calendar className="w-3.5 h-3.5" />
                      Graduated: {edu.year}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-[var(--bg)] border border-[var(--page-line)] text-foreground tabular-nums">
                      GPA: {edu.gpa}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 pb-2 border-b border-[var(--page-line)]">
              <Award className="w-5 h-5 text-[var(--page-accent)]" />
              <h3 className="text-xl font-semibold text-foreground">Certifications</h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.title}
                  className={`blueprint-panel p-5 flex flex-col justify-between gap-3 transition-colors ${
                    cert.primary
                      ? 'border-[var(--page-accent)]/60'
                      : 'hover:border-[var(--fg-2)]/40'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="text-base font-semibold text-foreground leading-snug">
                        {cert.title}
                      </h4>
                      {cert.primary && (
                        <span className="px-2 py-0.5 rounded bg-[var(--page-accent)]/15 border border-[var(--page-accent)]/40 font-mono text-[11px] text-[var(--page-accent)]">
                          Primary Cloud
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-mono text-[var(--accent-2)]">{cert.issuer}</p>
                    <p className="text-xs text-[var(--fg-2)] leading-relaxed">{cert.description}</p>
                  </div>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--page-accent)] hover:underline pt-1"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
