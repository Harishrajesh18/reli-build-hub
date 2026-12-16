import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PROFILE } from '@/content';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <main className="min-h-screen bg-[var(--page-bg)] text-[var(--page-fg)] blueprint-grid flex items-center justify-center px-4">
      <div className="blueprint-panel max-w-lg w-full p-8 space-y-5">
        <div className="font-mono text-xs text-[var(--page-accent)] uppercase tracking-wider">
          404 / Route Not Provisioned
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          Nothing deployed at <span className="font-mono text-[var(--accent-2)]">{location.pathname}</span>.
        </h1>
        <p className="text-sm text-[var(--fg-2)] leading-relaxed">
          That endpoint isn&apos;t registered on {PROFILE.name}&apos;s control plane. Return to the main portfolio or download the resume directly.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[var(--page-accent)] text-[#0b0f14] text-xs font-semibold hover:opacity-90"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Control Plane</span>
          </Link>
          <a
            href={PROFILE.resume}
            download
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-[var(--page-line)] bg-[var(--bg-2)] text-xs font-mono text-foreground hover:border-[var(--page-accent)]"
          >
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
