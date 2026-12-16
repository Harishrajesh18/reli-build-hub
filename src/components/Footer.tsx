import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '@/content';
import { scrollToTarget } from '@/lib/smooth';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-[var(--page-line)] bg-[#0b0f14]">
      <div className="container mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm text-[var(--fg-2)]">
            © {currentYear} <span className="text-foreground font-semibold">{PROFILE.name}</span>
          </p>
          <p className="font-mono text-xs text-muted-foreground mt-0.5">
            {PROFILE.role} • {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded border border-[var(--page-line)] bg-[var(--bg-2)] flex items-center justify-center text-foreground hover:border-[var(--page-accent)] hover:text-[var(--page-accent)] transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded border border-[var(--page-line)] bg-[var(--bg-2)] flex items-center justify-center text-foreground hover:border-[var(--page-accent)] hover:text-[var(--page-accent)] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="w-9 h-9 rounded border border-[var(--page-line)] bg-[var(--bg-2)] flex items-center justify-center text-foreground hover:border-[var(--page-accent)] hover:text-[var(--page-accent)] transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => scrollToTarget('#home')}
            className="w-9 h-9 rounded border border-[var(--page-line)] bg-[var(--bg-2)] flex items-center justify-center text-foreground hover:border-[var(--page-accent)] hover:text-[var(--page-accent)] transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
