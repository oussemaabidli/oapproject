import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/studio';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#07080A] text-[#F4F5F7] pt-28 md:pt-36 pb-24">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <header className="space-y-5 pb-14 border-b border-white/10">
          <p className="text-xs font-mono tracking-[0.12em] text-[#60A5FA]">
            SERVICES
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.6vw,4rem)] font-semibold tracking-tight leading-[1.03] max-w-3xl">
            Engineering and design capabilities.
          </h1>
          <p className="text-base text-[#9BA1AE] max-w-2xl leading-relaxed">
            We focus on practical, maintainable digital product capabilities
            across frontend engineering, backend architecture, UI/UX design,
            SaaS platforms, and custom business software.
          </p>
        </header>

        <div className="divide-y divide-white/10">
          {SERVICES.map((service) => (
            <section
              key={service.id}
              id={service.id}
              className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 flex items-baseline gap-6">
                <span className="text-xs font-mono text-[#60A5FA] tabular-nums shrink-0">
                  {service.index}
                </span>
                <div className="space-y-2">
                  <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#F4F5F7]">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#9BA1AE]">{service.summary}</p>
                </div>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm md:text-base text-[#D1D5DB] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="lg:col-span-3 space-y-2.5">
                <p className="text-xs font-mono text-[#6B7280]">Focus Areas</p>
                <ul className="space-y-1.5 text-sm text-[#9BA1AE]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="border-b border-white/5 pb-1.5">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        {/* Bottom CTA */}
        <section className="mt-8 pt-14 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl md:text-3xl font-semibold">
              Planning a digital product or custom system?
            </h2>
            <p className="text-sm text-[#9BA1AE]">
              Share your requirements and we will outline a pragmatic technical
              and design direction.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#F4F5F7] text-[#07080A] hover:bg-white transition-colors rounded-sm whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
}
