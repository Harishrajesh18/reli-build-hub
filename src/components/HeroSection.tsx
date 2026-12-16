import { useRef } from 'react';
import { ArrowDownRight, Download, ExternalLink, Mail } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.png';
import { CERTIFICATIONS, PROFILE } from '@/content';
import { useHeroIntro, scrollToTarget } from '@/lib/smooth';

const HeroSection = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  useHeroIntro(heroRef);

  const awsCert = CERTIFICATIONS[0];
  const oracleCert = CERTIFICATIONS[1];

  return (
    <section
      id="home"
      ref={heroRef}
      className="min-h-[92svh] pt-24 pb-16 md:pb-24 flex items-end relative blueprint-grid"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left 7 cols: Positioning & Primary Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div data-hero-fade className="flex flex-wrap items-center gap-3">
              <span className="section-kicker">00 / Cloud Control Plane</span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--page-line)] bg-[var(--bg-2)] text-xs font-mono text-foreground">
                <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                {PROFILE.availability}
              </span>
            </div>

            <h1 className="text-[clamp(2.4rem,5.4vw,4.75rem)] font-bold leading-[0.96] tracking-tight text-foreground">
              <span data-hero-line>
                <span>AWS Cloud operations,</span>
              </span>
              <span data-hero-line>
                <span>
                  <em className="not-italic text-[var(--page-accent)]">EKS orchestration</em> &amp;
                </span>
              </span>
              <span data-hero-line>
                <span>team automation.</span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="text-base md:text-lg text-[var(--fg-2)] max-w-[54ch] leading-relaxed"
            >
              {PROFILE.heroLede}
            </p>

            {/* Primary & Secondary CTAs */}
            <div data-hero-fade className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToTarget('#operations')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[var(--page-accent)] text-[#0b0f14] font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <span>Inspect Live Control Plane</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <a
                href={PROFILE.resume}
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded border border-[var(--page-line)] bg-[var(--bg-2)] hover:border-[var(--page-accent)] text-sm font-medium text-foreground transition-colors"
              >
                <Download className="w-4 h-4 text-[var(--page-accent)]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#contact');
                }}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Contact</span>
              </a>
            </div>
          </div>

          {/* Right 5 cols: Portrait & Verified Recruiter Dossier */}
          <div data-hero-fade className="lg:col-span-5">
            <div className="blueprint-panel p-5 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden border border-[var(--page-line)] bg-[var(--bg)] shrink-0">
                  <img
                    src={profilePhoto}
                    alt="Harish R, AWS Cloud and DevOps Engineer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-xs text-[var(--page-accent)] uppercase tracking-wider">
                    Recruiter Dossier
                  </div>
                  <div className="text-xl font-bold text-foreground truncate mt-0.5">
                    {PROFILE.name}
                  </div>
                  <div className="text-sm text-[var(--fg-2)]">{PROFILE.currentRole}</div>
                  <div className="text-xs font-mono text-muted-foreground mt-1">
                    {PROFILE.location}
                  </div>
                </div>
              </div>

              <dl className="divide-y divide-[var(--page-line)] border-t border-[var(--page-line)] text-xs">
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-mono text-muted-foreground">Primary Cloud</dt>
                  <dd className="text-right font-medium text-foreground">
                    {awsCert.credentialUrl ? (
                      <a
                        href={awsCert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--page-accent)] hover:underline"
                      >
                        AWS SAA Certified
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      'AWS Cloud'
                    )}
                  </dd>
                </div>

                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-mono text-muted-foreground">Multi-Cloud</dt>
                  <dd className="text-right font-medium text-foreground">
                    {oracleCert.credentialUrl ? (
                      <a
                        href={oracleCert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent-2)] hover:underline"
                      >
                        Oracle Architect Assoc.
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      'Oracle Architect'
                    )}
                  </dd>
                </div>

                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-mono text-muted-foreground">Orchestration</dt>
                  <dd className="text-right font-medium text-foreground">
                    AWS EKS (Provision, Upgrade, Debug)
                  </dd>
                </div>

                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="font-mono text-muted-foreground">AI Automation</dt>
                  <dd className="text-right font-medium text-foreground">
                    AWS Quick Automations
                  </dd>
                </div>

                <div className="pt-2.5 flex items-center justify-between gap-3">
                  <dt className="font-mono text-muted-foreground">Education</dt>
                  <dd className="text-right font-medium text-foreground tabular-nums">
                    MCA 2026 (8.18) • BCA 2024 (7.5)
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
