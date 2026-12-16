import { useEffect, useState } from 'react';
import { Check, Copy, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '@/content';
import { scrollToTarget } from '@/lib/smooth';

const navItems = [
  { name: 'Profile', href: '#about' },
  { name: 'Control Plane', href: '#operations' },
  { name: 'Capabilities', href: '#skills' },
  { name: 'Credentials', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const ids = ['home', ...navItems.map((item) => item.href.slice(1))];
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    scrollToTarget(href);
  };

  const copyDossier = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.hrDossierText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        isScrolled
          ? 'bg-[#0b0f14]/92 backdrop-blur-md border-[var(--page-line)]'
          : 'bg-[#0b0f14]/70 backdrop-blur-sm border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:px-3 focus:py-2 focus:rounded focus:bg-[var(--page-accent)] focus:text-[#0b0f14] focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary navigation"
        className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground"
        >
          <span className="w-7 h-7 rounded border border-[var(--page-line)] bg-[var(--bg-2)] flex items-center justify-center font-mono text-xs text-[var(--page-accent)]">
            HR
          </span>
          <span>{PROFILE.name}</span>
          <span className="hidden sm:inline font-mono text-xs text-muted-foreground">
            / AWS Cloud
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-xs font-mono uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-[var(--page-accent)]'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={copyDossier}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[var(--page-line)] bg-[var(--bg-2)] hover:border-[var(--page-accent)] text-xs font-mono text-foreground transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[var(--page-accent)]" />}
            <span>{copied ? 'HR Brief Copied' : 'Copy HR Brief'}</span>
          </button>

          <a
            href={PROFILE.resume}
            download
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[var(--page-accent)] text-[#0b0f14] hover:opacity-90 text-xs font-semibold transition-opacity"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume PDF</span>
          </a>
        </div>

        <button
          type="button"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded border border-[var(--page-line)] text-foreground hover:border-[var(--page-accent)] transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[var(--page-line)] bg-[#0b0f14]/95 backdrop-blur-md px-4 py-4 space-y-2"
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="block px-3 py-2.5 rounded text-sm font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground hover:bg-[var(--bg-2)] transition-colors"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyDossier}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-[var(--page-line)] bg-[var(--bg-2)] text-xs font-mono text-foreground"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[var(--page-accent)]" />}
              <span>{copied ? 'HR Brief Copied' : 'Copy HR Brief'}</span>
            </button>
            <a
              href={PROFILE.resume}
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[var(--page-accent)] text-[#0b0f14] text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
