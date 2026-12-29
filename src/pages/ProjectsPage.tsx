import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';
import { ProjectFilterCategory } from '../types/studio';
import { filterProjects, getStatusToneClass } from '../utils/studioLogic';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectFilterCategory>('All');

  const filtered = filterProjects(PROJECTS, activeCategory);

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
        {/* Page Header */}
        <header className="space-y-5 pb-12 border-b border-white/10">
          <p className="text-xs font-mono tracking-[0.12em] text-[#60A5FA]">
            PORTFOLIO
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.6vw,4rem)] font-semibold tracking-tight leading-[1.03] max-w-3xl">
            Projects &amp; product concepts.
          </h1>
          <p className="text-base text-[#9BA1AE] max-w-2xl leading-relaxed">
            A company portfolio spanning ongoing software engineering, developed
            business systems, active web applications, and experimental concepts.
            Each project clearly distinguishes its current development status.
          </p>
        </header>

        {/* Interactive Filter Bar */}
        <div className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_FILTERS.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#F4F5F7] text-[#07080A]'
                      : 'bg-[#0E1014] text-[#9BA1AE] hover:text-[#F4F5F7] border border-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-mono text-[#6B7280] tabular-nums whitespace-nowrap shrink-0">
            Showing {filtered.length} of {PROJECTS.length}
          </p>
        </div>

        {/* Project Gallery */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center space-y-4">
            <p className="text-[#9BA1AE]">
              No projects match this filter category.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="px-5 py-2.5 text-sm font-medium bg-[#F4F5F7] text-[#07080A] rounded-sm hover:bg-white transition-colors cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="divide-y divide-white/10">
            {filtered.map((project, idx) => (
              <article key={project.id} className="py-12 md:py-16">
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div
                    className={`lg:col-span-6 overflow-hidden border border-white/10 ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <MediaFrame
                      src={project.heroImage}
                      alt={project.heroAlt}
                      fallbackTitle={project.name}
                      eager={idx < 2}
                    />
                  </div>
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      idx % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9BA1AE]">
                      <span className="font-mono tabular-nums">{project.index}</span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span className={getStatusToneClass(project.status)}>
                        {project.status}
                      </span>
                    </div>

                    <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                      {project.name}
                    </h2>

                    <p className="text-sm md:text-base text-[#9BA1AE] leading-relaxed">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B7280] font-mono">
                      {project.technologies.map((tech, tIdx) => (
                        <span key={tech}>
                          {tech}
                          {tIdx < project.technologies.length - 1 ? ' ·' : ''}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-[#F4F5F7] group-hover:text-[#60A5FA] transition-colors">
                      <span>View case study</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
