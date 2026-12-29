import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppRoute } from '../types/studio';

interface HeaderProps {
  route: AppRoute;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Projects', path: '/projects', key: 'projects' },
  { label: 'Services', path: '/services', key: 'services' },
  { label: 'About', path: '/about', key: 'about' },
  { label: 'Process', path: '/process', key: 'process' },
] as const;

export function Header({ route, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
    setMobileOpen(false);
  };

  const isNavActive = (key: string) => {
    if (key === 'projects') {
      return route.page === 'projects' || route.page === 'project-detail';
    }
    return route.page === key;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#07080A]/92 border-b border-white/10'
          : 'bg-[#07080A]/75 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-lg font-semibold tracking-tight text-[#F4F5F7] hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          OAP Project
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => {
            const active = isNavActive(link.key);
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                aria-current={active ? 'page' : undefined}
                className={`relative text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 ${
                  active
                    ? 'text-[#F4F5F7]'
                    : 'text-[#9BA1AE] hover:text-[#F4F5F7]'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-px bg-[#3B82F6]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA (plus mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#07080A] bg-[#F4F5F7] hover:bg-white transition-colors rounded-sm whitespace-nowrap shrink-0"
          >
            Start a Project
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4F5F7] hover:bg-white/10 transition-colors rounded-sm"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-white/10 bg-[#07080A] px-6 py-8"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className={`py-3 text-lg font-display border-b border-white/10 ${
                route.page === 'home' ? 'text-[#60A5FA]' : 'text-[#F4F5F7]'
              }`}
            >
              Home
            </a>
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.key);
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-3 text-lg font-display border-b border-white/10 ${
                    active ? 'text-[#60A5FA]' : 'text-[#F4F5F7]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="mt-6 inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#07080A] bg-[#F4F5F7] hover:bg-white transition-colors rounded-sm"
            >
              Start a Project
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
