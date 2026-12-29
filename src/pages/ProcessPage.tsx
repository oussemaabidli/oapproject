import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STAGES } from '../data/studio';

interface ProcessPageProps {
  onNavigate: (path: string) => void;
}

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeStage = PROCESS_STAGES[selectedIndex];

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
            OUR PROCESS
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.6vw,4rem)] font-semibold tracking-tight leading-[1.03] max-w-3xl">
            Six disciplined phases from concept to launch.
          </h1>
          <p className="text-base text-[#9BA1AE] max-w-2xl leading-relaxed">
            A transparent development workflow that keeps product objectives,
            technical architecture, visual craft, and engineering quality
            aligned from day one.
          </p>
        </header>

        {/* Interactive Stage Selector */}
        <section className="py-12 md:py-16 border-b border-white/10 space-y-10">
          <div
            role="tablist"
            aria-label="Development process stages"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
          >
            {PROCESS_STAGES.map((stage, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={stage.index}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedIndex(idx)}
                  className={`p-4 text-left border transition-colors cursor-pointer rounded-sm ${
                    active
                      ? 'border-[#3B82F6] bg-[#0F131B] text-[#F4F5F7]'
                      : 'border-white/10 bg-[#0B0D11] text-[#9BA1AE] hover:border-white/30 hover:text-[#F4F5F7]'
                  }`}
                >
                  <span
                    className={`block text-xs font-mono tabular-nums mb-1.5 ${
                      active ? 'text-[#60A5FA]' : 'text-[#6B7280]'
                    }`}
                  >
                    {stage.index}
                  </span>
                  <span className="font-display text-sm font-semibold">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-8 border-t border-white/10"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-mono text-[#60A5FA] tabular-nums">
                Stage {activeStage.index} of 06
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold">
                {activeStage.title}
              </h2>
              <p className="text-sm text-[#9BA1AE]">{activeStage.summary}</p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#D1D5DB] leading-relaxed">
                {activeStage.detail}
              </p>
            </div>
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-mono text-[#6B7280]">Key Outputs</p>
              <ul className="space-y-2 text-sm text-[#D1D5DB]">
                {activeStage.outputs.map((output) => (
                  <li key={output} className="pb-2 border-b border-white/10">
                    {output}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Full Vertical Overview */}
        <section className="py-12 divide-y divide-white/10">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.index}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              <span className="md:col-span-1 text-xs font-mono text-[#60A5FA] tabular-nums">
                {stage.index}
              </span>
              <h3 className="md:col-span-3 font-display text-2xl font-semibold text-[#F4F5F7]">
                {stage.title}
              </h3>
              <p className="md:col-span-4 text-sm text-[#F4F5F7] leading-relaxed">
                {stage.summary}
              </p>
              <p className="md:col-span-4 text-sm text-[#9BA1AE] leading-relaxed">
                {stage.detail}
              </p>
            </div>
          ))}
        </section>

        <section className="pt-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm text-[#9BA1AE]">
            Ready to walk through Discovery for your next digital product?
          </p>
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#F4F5F7] text-[#07080A] hover:bg-white transition-colors rounded-sm whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
}
