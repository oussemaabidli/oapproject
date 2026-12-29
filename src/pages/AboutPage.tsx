import { ArrowRight } from 'lucide-react';
import { PHILOSOPHY_PRINCIPLES, TECH_STACK } from '../data/studio';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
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
        {/* Intro */}
        <header className="space-y-6 pb-16 border-b border-white/10">
          <p className="text-xs font-mono tracking-[0.12em] text-[#60A5FA]">
            ABOUT OAP PROJECT
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] font-semibold tracking-tight leading-[1.03] max-w-4xl">
            More than code. We build digital experiences.
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 max-w-4xl text-base text-[#9BA1AE] leading-relaxed">
            <p>
              OAP Project is a technology-driven digital studio focused on
              turning ideas into functional, scalable, and meaningful digital
              products.
            </p>
            <p>
              We combine software engineering, creative thinking, product
              design, and modern technology to develop solutions that address
              real-world problems.
            </p>
          </div>
        </header>

        {/* Philosophy */}
        <section className="py-16 md:py-24 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-display text-2xl md:text-3xl font-semibold">
              Our Philosophy
            </h2>
            <p className="text-sm text-[#9BA1AE] leading-relaxed">
              Five principles shaping how we think about architecture,
              interface craft, and long-term engineering.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10">
            {PHILOSOPHY_PRINCIPLES.map((item) => (
              <div key={item.index} className="py-6 grid grid-cols-12 gap-4">
                <span className="col-span-2 sm:col-span-1 text-xs font-mono text-[#60A5FA] tabular-nums pt-1">
                  {item.index}
                </span>
                <div className="col-span-10 sm:col-span-11 space-y-1.5">
                  <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#9BA1AE] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Experience */}
        <section className="py-16 md:py-24 border-b border-white/10 space-y-12">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-display text-2xl md:text-3xl font-semibold">
              Technology
            </h2>
            <p className="text-sm md:text-base text-[#9BA1AE] leading-relaxed">
              Technologies we have experience working with across web
              applications, backend services, relational databases, and product
              development workflows. Each tool is chosen specifically for the
              project it serves.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {TECH_STACK.map((group) => (
              <div
                key={group.id}
                className="space-y-4 pt-5 border-t border-white/15"
              >
                <h3 className="font-display text-lg font-semibold text-[#F4F5F7]">
                  {group.category}
                </h3>
                <p className="text-xs text-[#6B7280] leading-relaxed">
                  {group.note}
                </p>
                <ul className="space-y-2 pt-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm font-mono text-[#D1D5DB] py-1 border-b border-white/5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Links */}
        <section className="pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <a
            href="/process"
            onClick={(e) => handleLink(e, '/process')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#9BA1AE] hover:text-[#F4F5F7] transition-colors"
          >
            <span>See how we work — Our Process</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#F4F5F7] text-[#07080A] hover:bg-white transition-colors rounded-sm self-start sm:self-auto"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
}
