import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { ProjectDiagram } from '../components/ProjectDiagram';
import { getAdjacentProjects, getProjectBySlug } from '../data/projects';
import { getStatusToneClass } from '../utils/studioLogic';

interface CaseStudyPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function CaseStudyPage({ slug, onNavigate }: CaseStudyPageProps) {
  const project = getProjectBySlug(slug);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveSlideIndex(0);
    setLightboxOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight' && project) {
        setActiveSlideIndex((prev) => (prev + 1) % project.gallery.length);
      }
      if (e.key === 'ArrowLeft' && project) {
        setActiveSlideIndex(
          (prev) => (prev - 1 + project.gallery.length) % project.gallery.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, project]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  if (!project) {
    return (
      <div className="bg-[#07080A] text-[#F4F5F7] pt-36 pb-28">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 space-y-6">
          <p className="text-xs font-mono text-[#60A5FA]">404</p>
          <h1 className="font-display text-3xl md:text-5xl font-semibold">
            Project not found.
          </h1>
          <p className="text-[#9BA1AE] max-w-lg">
            The requested case study does not exist or may have moved.
          </p>
          <a
            href="/projects"
            onClick={(e) => handleLink(e, '/projects')}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#F4F5F7] text-[#07080A] rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to projects</span>
          </a>
        </div>
      </div>
    );
  }

  const { previous, next } = getAdjacentProjects(project.slug);
  const currentSlide = project.gallery[activeSlideIndex] ?? project.gallery[0];

  return (
    <article className="bg-[#07080A] text-[#F4F5F7] pt-28 md:pt-36 pb-24">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        {/* Back link */}
        <a
          href="/projects"
          onClick={(e) => handleLink(e, '/projects')}
          className="inline-flex items-center gap-2 text-sm text-[#9BA1AE] hover:text-[#F4F5F7] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>All projects</span>
        </a>

        {/* Title & Metadata */}
        <header className="space-y-6 pb-12 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9BA1AE]">
            <span className="font-mono tabular-nums">Project {project.index}</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span className={getStatusToneClass(project.status)}>
              {project.status}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold tracking-tight leading-[1.02]">
            {project.name}
          </h1>

          <p className="text-base md:text-lg text-[#9BA1AE] max-w-3xl leading-relaxed">
            {project.description}
          </p>

          {project.isConcept && (
            <p className="text-xs md:text-sm text-[#D1D5DB] pt-2 border-t border-white/10 max-w-2xl">
              Status note: This work is presented strictly as a{' '}
              {project.status.toLowerCase()}, not a completed commercial product.
            </p>
          )}
        </header>

        {/* Interactive Visual Demonstration Switcher */}
        <section className="py-12 md:py-16 border-b border-white/10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div role="tablist" aria-label="Project visual views" className="flex items-center gap-2">
              {project.gallery.map((slide, idx) => {
                const active = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#F4F5F7] text-[#07080A]'
                        : 'bg-[#0E1014] text-[#9BA1AE] hover:text-[#F4F5F7] border border-white/10'
                    }`}
                  >
                    {slide.label}
                  </button>
                );
              })}
            </div>

            {currentSlide.kind === 'image' && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#9BA1AE] hover:text-[#F4F5F7] border border-white/10 rounded-sm transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Inspect full view</span>
              </button>
            )}
          </div>

          <div className="border border-white/10 overflow-hidden bg-[#0B0D11]">
            {currentSlide.kind === 'image' && currentSlide.imageSrc ? (
              <MediaFrame
                src={currentSlide.imageSrc}
                alt={currentSlide.alt ?? project.heroAlt}
                fallbackTitle={project.name}
                eager
              />
            ) : currentSlide.diagramType ? (
              <ProjectDiagram type={currentSlide.diagramType} />
            ) : null}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9BA1AE]">
            <p>{currentSlide.caption}</p>
            {project.gallery.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous visual"
                  onClick={() =>
                    setActiveSlideIndex(
                      (prev) =>
                        (prev - 1 + project.gallery.length) %
                        project.gallery.length,
                    )
                  }
                  className="inline-flex items-center justify-center w-9 h-9 border border-white/10 hover:border-white/30 text-[#F4F5F7] rounded-sm cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-mono tabular-nums px-1">
                  {activeSlideIndex + 1} / {project.gallery.length}
                </span>
                <button
                  type="button"
                  aria-label="Next visual"
                  onClick={() =>
                    setActiveSlideIndex(
                      (prev) => (prev + 1) % project.gallery.length,
                    )
                  }
                  className="inline-flex items-center justify-center w-9 h-9 border border-white/10 hover:border-white/30 text-[#F4F5F7] rounded-sm cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Objective & Stack */}
        <section className="py-12 md:py-16 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xs font-mono text-[#60A5FA]">Objective</h2>
            <p className="text-base md:text-lg text-[#F4F5F7] leading-relaxed">
              {project.objective}
            </p>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xs font-mono text-[#60A5FA]">
              Technologies &amp; Focus
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 border-t border-white/10 pt-4">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="text-sm font-mono text-[#D1D5DB] py-1 border-b border-white/5"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Ecosystem Components (Talel etc.) */}
        {project.components && project.components.length > 0 && (
          <section className="py-12 md:py-16 border-b border-white/10 space-y-8">
            <h2 className="font-display text-2xl md:text-3xl font-semibold">
              Platform Components
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
              {project.components.map((component, idx) => (
                <div
                  key={component}
                  className="pt-4 border-t border-white/15 space-y-1.5"
                >
                  <span className="text-xs font-mono text-[#6B7280] tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-base font-medium text-[#F4F5F7]">
                    {component}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Features */}
        <section className="py-12 md:py-16 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-display text-2xl md:text-3xl font-semibold">
              {project.featuresLabel}
            </h2>
            <p className="text-sm text-[#9BA1AE] leading-relaxed">
              {project.isConcept
                ? 'Proposed functional capabilities defining this product concept.'
                : 'Core functional and technical areas structuring the application.'}
            </p>
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-white/10 border-t border-b border-white/10">
              {project.features.map((feat, idx) => (
                <li
                  key={feat}
                  className="py-4 flex items-baseline gap-5 text-sm md:text-base text-[#D1D5DB]"
                >
                  <span className="text-xs font-mono text-[#6B7280] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Design & Engineering Challenges */}
        <section className="py-12 md:py-16 border-b border-white/10 space-y-8">
          <h2 className="font-display text-2xl md:text-3xl font-semibold">
            Design &amp; Engineering Challenges
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {project.challenges.map((challenge) => (
              <div
                key={challenge.title}
                className="space-y-3 pt-5 border-t border-white/15"
              >
                <h3 className="font-display text-lg font-semibold text-[#F4F5F7]">
                  {challenge.title}
                </h3>
                <p className="text-sm text-[#9BA1AE] leading-relaxed">
                  {challenge.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Development Process */}
        <section className="py-12 md:py-16 border-b border-white/10 space-y-8">
          <h2 className="font-display text-2xl md:text-3xl font-semibold">
            Development Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {project.processSteps.map((step, idx) => (
              <div
                key={step.phase}
                className="space-y-2.5 pt-5 border-t border-white/15"
              >
                <span className="text-xs font-mono text-[#60A5FA] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-base font-semibold text-[#F4F5F7]">
                  {step.phase}
                </h3>
                <p className="text-sm text-[#9BA1AE] leading-relaxed">
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          {previous && (
            <a
              href={`/projects/${previous.slug}`}
              onClick={(e) => handleLink(e, `/projects/${previous.slug}`)}
              className="group inline-flex flex-col gap-1"
            >
              <span className="text-xs text-[#6B7280] inline-flex items-center gap-1.5">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Previous project
              </span>
              <span className="font-display text-xl font-semibold text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                {previous.name}
              </span>
            </a>
          )}
          {next && (
            <a
              href={`/projects/${next.slug}`}
              onClick={(e) => handleLink(e, `/projects/${next.slug}`)}
              className="group inline-flex flex-col sm:items-end gap-1"
            >
              <span className="text-xs text-[#6B7280] inline-flex items-center gap-1.5">
                Next project
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-semibold text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                {next.name}
              </span>
            </a>
          )}
        </nav>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && currentSlide.kind === 'image' && currentSlide.imageSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} image preview`}
          className="fixed inset-0 z-[70] bg-[#050608]/95 flex flex-col items-center justify-center p-6"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close image preview"
            className="absolute top-6 right-6 inline-flex items-center justify-center w-11 h-11 text-[#F4F5F7] border border-white/15 hover:bg-white/10 rounded-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={currentSlide.imageSrc}
            alt={currentSlide.alt ?? project.heroAlt}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[80vh] object-contain border border-white/10"
          />
          <p className="mt-4 text-sm text-[#9BA1AE] text-center max-w-2xl">
            {currentSlide.caption}
          </p>
        </div>
      )}
    </article>
  );
}
