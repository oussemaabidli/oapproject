interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-white/10 bg-[#07080A]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display text-2xl font-semibold tracking-tight text-[#F4F5F7] inline-block"
            >
              OAP Project
            </a>
            <p className="text-sm text-[#9BA1AE] leading-relaxed max-w-sm">
              Independent digital technology and software development studio
              focused on designing, engineering, and building modern digital
              products.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-medium text-[#6B7280]">Studio</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'Projects', path: '/projects' },
                { label: 'Services', path: '/services' },
                { label: 'About', path: '/about' },
                { label: 'Process', path: '/process' },
                { label: 'Contact', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="text-[#9BA1AE] hover:text-[#F4F5F7] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-medium text-[#6B7280]">Selected Projects</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Talel', path: '/projects/talel' },
                { label: 'AOP Restaurant POS', path: '/projects/aop-restaurant-pos' },
                { label: 'Pawsley', path: '/projects/pawsley' },
                { label: 'UniMind (Concept)', path: '/projects/unimind' },
                { label: 'Digital Portfolio Device (Concept)', path: '/projects/digital-portfolio-device' },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="text-[#9BA1AE] hover:text-[#F4F5F7] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7280]">
          <p>© {new Date().getFullYear()} OAP Project. All rights reserved.</p>
          <p>Contact details configurable prior to public launch.</p>
        </div>
      </div>
    </footer>
  );
}
