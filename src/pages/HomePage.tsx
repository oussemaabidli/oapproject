import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroSculpture } from '../components/HeroSculpture';
import { MediaFrame } from '../components/MediaFrame';
import { PROJECTS } from '../data/projects';
import {
  PHILOSOPHY_PRINCIPLES,
  PROCESS_STAGES,
  SERVICES,
  TECH_STACK,
} from '../data/studio';
import { useReveal } from '../hooks/useReveal';
import { getStatusToneClass } from '../utils/studioLogic';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const workReveal = useReveal();
  const servicesReveal = useReveal();
  const approachReveal = useReveal();
  const techReveal = useReveal();
  const philosophyReveal = useReveal();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  const flagship = PROJECTS[0]; // Talel
  const secondaryPair = PROJECTS.slice(1, 3); // AOP Restaurant POS, Pawsley
  const conceptPair = PROJECTS.slice(3, 5); // UniMind, Digital Portfolio Device

  return (
    <div className="bg-[#07080A] text-[#F4F5F7]">
      {/* HERO */}
      <section className="relative min-h-[100svh] pt-24 md:pt-28 pb-16 flex flex-col justify-between overflow-hidden studio-grid-lines border-b border-white/10">
        {/* Subtle radial atmospheric light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-10%] w-[720px] h-[720px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14)_0%,rgba(7,8,10,0)_68%)]"
        />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 md:px-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-6 space-y-7 md:space-y-8">
            <p className="text-xs md:text-sm font-mono tracking-[0.14em] text-[#9BA1AE]">
              OAP PROJECT
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[0.98] tracking-[-0.035em] font-semibold text-[#F4F5F7] max-w-xl">
              We build what’s next.
            </h1>

            <p className="text-base md:text-lg text-[#9BA1AE] leading-relaxed max-w-lg">
              From ambitious ideas to powerful digital products. We design,
              engineer, and build technology that moves businesses forward.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="/projects"
                onClick={(e) => handleLink(e, '/projects')}
                className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-medium bg-[#F4F5F7] text-[#07080A] hover:bg-white transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-medium text-[#F4F5F7] border border-white/20 hover:border-white/45 hover:bg-white/5 transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Start a Project</span>
              </a>
            </div>
          </div>

          {/* Right Interactive 3D Sculpture */}
          <div className="lg:col-span-6 h-[340px] sm:h-[420px] lg:h-[580px] w-full relative">
            <HeroSculpture />
          </div>
        </div>

        {/* Quiet lower metadata strip */}
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 md:px-10 pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 mt-10 text-xs text-[#9BA1AE]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Independent Technology Studio</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>Web, SaaS, Business Software &amp; Product Design</span>
          </div>
          <a
            href="#selected-work"
            className="text-[#F4F5F7] hover:text-[#60A5FA] transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Scroll to explore</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      {/* SUBTLE EDITORIAL MARQUEE DIVIDER */}
      <div
        aria-hidden="true"
        className="border-b border-white/10 bg-[#0A0C10] py-4 overflow-hidden select-none"
      >
        <div className="marquee-track text-xs font-mono tracking-[0.12em] text-[#6B7280]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 shrink-0">
              <span>Full-Stack Web Development</span>
              <span className="text-[#3B82F6]">·</span>
              <span>SaaS &amp; Platforms</span>
              <span className="text-[#3B82F6]">·</span>
              <span>Custom Business Software</span>
              <span className="text-[#3B82F6]">·</span>
              <span>UI/UX Product Design</span>
              <span className="text-[#3B82F6]">·</span>
              <span>Backend &amp; Database Architecture</span>
              <span className="text-[#3B82F6]">·</span>
              <span>AI &amp; Automation Concepts</span>
              <span className="text-[#3B82F6]">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* 1. SELECTED WORK */}
      <section
        id="selected-work"
        className="max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32"
      >
        <div
          ref={workReveal.ref}
          className={`reveal-up ${workReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#60A5FA] tabular-nums">
                01 · Selected Work
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-[#F4F5F7]">
                Systems, platforms, and product concepts.
              </h2>
            </div>
            <a
              href="/projects"
              onClick={(e) => handleLink(e, '/projects')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F5F7] hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View all projects</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Flagship Project — Full-width editorial split */}
          <article className="py-12 md:py-16 border-b border-white/10">
            <a
              href={`/projects/${flagship.slug}`}
              onClick={(e) => handleLink(e, `/projects/${flagship.slug}`)}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-7 overflow-hidden border border-white/10">
                <MediaFrame
                  src={flagship.heroImage}
                  alt={flagship.heroAlt}
                  fallbackTitle={flagship.name}
                  eager
                />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9BA1AE]">
                  <span className="font-mono tabular-nums">{flagship.index}</span>
                  <span aria-hidden="true" className="text-white/25">·</span>
                  <span>{flagship.categoryLabel}</span>
                  <span aria-hidden="true" className="text-white/25">·</span>
                  <span className={getStatusToneClass(flagship.status)}>
                    {flagship.status}
                  </span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                  {flagship.name}
                </h3>
                <p className="text-sm md:text-base text-[#9BA1AE] leading-relaxed">
                  {flagship.shortDescription}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B7280] font-mono">
                  {flagship.technologies.slice(0, 6).map((tech, idx) => (
                    <span key={tech}>
                      {tech}
                      {idx < 5 ? ' ·' : ''}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                  <span>Read case study</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </a>
          </article>

          {/* Secondary Engineering Pair */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 py-12 md:py-16 border-b border-white/10">
            {secondaryPair.map((project) => (
              <article key={project.id}>
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                  className="group block space-y-5"
                >
                  <div className="border border-white/10 overflow-hidden">
                    <MediaFrame
                      src={project.heroImage}
                      alt={project.heroAlt}
                      fallbackTitle={project.name}
                    />
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9BA1AE]">
                      <span className="font-mono tabular-nums">{project.index}</span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span className={getStatusToneClass(project.status)}>
                        {project.status}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#9BA1AE] leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>
                </a>
              </article>
            ))}
          </div>

          {/* Concept & Experimental Pair */}
          <div className="pt-12 md:pt-16 space-y-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-mono text-[#9BA1AE]">
                Product Concepts &amp; Experimental Research
              </p>
              <span className="text-xs text-[#6B7280]">
                Exploratory concepts — not completed commercial products
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              {conceptPair.map((project) => (
                <article key={project.id}>
                  <a
                    href={`/projects/${project.slug}`}
                    onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                    className="group block space-y-5"
                  >
                    <div className="border border-white/10 overflow-hidden">
                      <MediaFrame
                        src={project.heroImage}
                        alt={project.heroAlt}
                        fallbackTitle={project.name}
                      />
                    </div>
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9BA1AE]">
                        <span className="font-mono tabular-nums">{project.index}</span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span className={getStatusToneClass(project.status)}>
                          {project.status}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-sm text-[#9BA1AE] leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE DO */}
      <section className="border-t border-white/10 bg-[#0A0C10]">
        <div
          ref={servicesReveal.ref}
          className={`max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32 reveal-up ${
            servicesReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-mono text-[#60A5FA] tabular-nums">
                02 · What We Do
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F5F7]">
                Capabilities built for real products.
              </h2>
              <p className="text-sm md:text-base text-[#9BA1AE] leading-relaxed">
                From architectural framing and interface design to full-stack
                engineering and relational databases, every engagement centers
                on durable software.
              </p>
              <a
                href="/services"
                onClick={(e) => handleLink(e, '/services')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F5F7] hover:text-[#60A5FA] transition-colors pt-2"
              >
                <span>Explore all services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10">
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-1 text-xs font-mono text-[#6B7280] tabular-nums">
                    {service.index}
                  </span>
                  <h3 className="sm:col-span-4 font-display text-lg md:text-xl font-medium text-[#F4F5F7]">
                    {service.title}
                  </h3>
                  <p className="sm:col-span-7 text-sm text-[#9BA1AE] leading-relaxed">
                    {service.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR APPROACH */}
      <section className="border-t border-white/10 bg-[#07080A]">
        <div
          ref={approachReveal.ref}
          className={`max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32 reveal-up ${
            approachReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#60A5FA] tabular-nums">
                03 · Our Approach
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F5F7]">
                How ideas become working software.
              </h2>
            </div>
            <a
              href="/process"
              onClick={(e) => handleLink(e, '/process')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F5F7] hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View full process</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 pt-12">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.index}
                className="space-y-3 pb-8 border-b border-white/10"
              >
                <span className="text-xs font-mono text-[#60A5FA] tabular-nums">
                  {stage.index}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#9BA1AE] leading-relaxed">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNOLOGY STACK */}
      <section className="border-t border-white/10 bg-[#0A0C10]">
        <div
          ref={techReveal.ref}
          className={`max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32 reveal-up ${
            techReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="space-y-3 max-w-2xl pb-14">
            <p className="text-xs font-mono text-[#60A5FA] tabular-nums">
              04 · Technology Stack
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F5F7]">
              Tools and foundations we engineer with.
            </h2>
            <p className="text-sm md:text-base text-[#9BA1AE] leading-relaxed">
              We select technologies per project based on domain requirements,
              relational complexity, and long-term maintainability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-white/10 pt-12">
            {TECH_STACK.map((group) => (
              <div key={group.id} className="space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#F4F5F7]">
                  {group.category}
                </h3>
                <p className="text-xs text-[#6B7280] leading-relaxed">
                  {group.note}
                </p>
                <ul className="space-y-2 pt-2 border-t border-white/10">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-[#D1D5DB] font-mono py-0.5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR PHILOSOPHY */}
      <section className="border-t border-white/10 bg-[#07080A]">
        <div
          ref={philosophyReveal.ref}
          className={`max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32 reveal-up ${
            philosophyReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-mono text-[#60A5FA] tabular-nums">
                05 · Our Philosophy
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-[#F4F5F7]">
                More than code. We build digital experiences.
              </h2>
              <p className="text-sm md:text-base text-[#9BA1AE] leading-relaxed">
                OAP Project combines software engineering, creative thinking,
                product design, and modern technology to develop solutions that
                address real-world problems.
              </p>
              <a
                href="/about"
                onClick={(e) => handleLink(e, '/about')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F5F7] hover:text-[#60A5FA] transition-colors pt-2"
              >
                <span>About OAP Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
              {PHILOSOPHY_PRINCIPLES.map((item) => (
                <div key={item.index} className="py-6 grid grid-cols-12 gap-4">
                  <span className="col-span-2 sm:col-span-1 text-xs font-mono text-[#6B7280] tabular-nums pt-1">
                    {item.index}
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-[#F4F5F7]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#9BA1AE] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="border-t border-white/10 bg-[#0B0E14]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32 text-center space-y-8">
          <p className="text-xs font-mono tracking-[0.14em] text-[#60A5FA]">
            COLLABORATION
          </p>
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-semibold tracking-tight leading-[1.05] text-[#F4F5F7] max-w-3xl mx-auto">
            Have an idea? Let’s build it.
          </h2>
          <p className="text-sm md:text-base text-[#9BA1AE] max-w-xl mx-auto leading-relaxed">
            Share the problem you want to solve, the product you are planning,
            or the system you want to modernize.
          </p>
          <div className="pt-2">
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="inline-flex items-center gap-2.5 px-7 py-4 text-sm font-medium bg-[#F4F5F7] text-[#07080A] hover:bg-white transition-colors rounded-sm"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
