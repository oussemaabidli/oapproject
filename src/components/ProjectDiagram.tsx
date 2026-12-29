import { ProjectSlug } from '../types/studio';

interface ProjectDiagramProps {
  type: ProjectSlug;
}

export function ProjectDiagram({ type }: ProjectDiagramProps) {
  if (type === 'talel') {
    return (
      <div className="w-full aspect-[16/9] bg-[#0B0D11] border border-white/10 p-6 md:p-10 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-xs text-[#9BA1AE] font-mono tabular-nums">
          <span>Talel Marketplace Ecosystem</span>
          <span>Architecture Overview</span>
        </div>
        <svg viewBox="0 0 880 360" className="w-full h-auto my-auto" role="img" aria-label="Talel marketplace architecture connecting customer, seller, and admin applications to a shared authentication, REST API, and PostgreSQL database layer.">
          <defs>
            <linearGradient id="talelLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="50%" stopColor="rgba(59,130,246,0.75)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.22)" />
            </linearGradient>
          </defs>
          {/* Top 3 Applications */}
          <g>
            <rect x="40" y="24" width="220" height="78" fill="#12151C" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <text x="60" y="54" fill="#F4F5F7" fontSize="15" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Customer Application</text>
            <text x="60" y="78" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Vehicle &amp; part requests, offers</text>

            <rect x="330" y="24" width="220" height="78" fill="#12151C" stroke="rgba(59,130,246,0.55)" strokeWidth="1" />
            <text x="350" y="54" fill="#F4F5F7" fontSize="15" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Seller Application</text>
            <text x="350" y="78" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Quotations, stock &amp; documents</text>

            <rect x="620" y="24" width="220" height="78" fill="#12151C" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <text x="640" y="54" fill="#F4F5F7" fontSize="15" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Admin &amp; Host Dashboard</text>
            <text x="640" y="78" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Verification, supervision &amp; RBAC</text>
          </g>
          {/* Connector lines */}
          <path d="M150 102 V136 H440 M440 102 V154 M730 102 V136 H440" stroke="url(#talelLine)" strokeWidth="1.5" fill="none" />
          {/* Middle Layer */}
          <g>
            <rect x="115" y="154" width="295" height="74" fill="#0F131B" stroke="rgba(59,130,246,0.45)" strokeWidth="1" />
            <text x="139" y="185" fill="#60A5FA" fontSize="14" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Shared Authentication System</text>
            <text x="139" y="207" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Role-based access across all surfaces</text>

            <rect x="470" y="154" width="295" height="74" fill="#0F131B" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
            <text x="494" y="185" fill="#F4F5F7" fontSize="14" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Dedicated REST Backend API</text>
            <text x="494" y="207" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Node.js · Express · Prisma ORM</text>
          </g>
          <path d="M262 228 V262 H440 M617 228 V262 H440 M440 262 V276" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" fill="none" />
          {/* Database Layer */}
          <rect x="210" y="276" width="460" height="64" fill="#12151C" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text x="440" y="305" textAnchor="middle" fill="#F4F5F7" fontSize="15" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">PostgreSQL Relational Database</text>
          <text x="440" y="325" textAnchor="middle" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Users · Vehicles · Requests · Offers · Orders · Documents · Inventory</text>
        </svg>
        <p className="text-xs text-[#6B7280]">
          Structural diagram depicting the ongoing multi-application architecture.
        </p>
      </div>
    );
  }

  if (type === 'aop-restaurant-pos') {
    return (
      <div className="w-full aspect-[16/9] bg-[#0B0D11] border border-white/10 p-6 md:p-10 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-xs text-[#9BA1AE] font-mono tabular-nums">
          <span>AOP Restaurant POS</span>
          <span>Operational Data Flow</span>
        </div>
        <svg viewBox="0 0 880 300" className="w-full h-auto my-auto" role="img" aria-label="AOP Restaurant POS data flow connecting React interface, PHP service layer, and MySQL database.">
          <rect x="40" y="88" width="185" height="120" fill="#12151C" stroke="rgba(255,255,255,0.16)" />
          <text x="62" y="128" fill="#F4F5F7" fontSize="15" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">POS Interface</text>
          <text x="62" y="152" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">React · HTML · CSS</text>
          <text x="62" y="176" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Order capture &amp; menu</text>

          <line x1="225" y1="148" x2="292" y2="148" stroke="#3B82F6" strokeWidth="1.5" />
          <polygon points="292,143 302,148 292,153" fill="#3B82F6" />

          <rect x="304" y="88" width="215" height="120" fill="#0F131B" stroke="rgba(59,130,246,0.5)" />
          <text x="326" y="128" fill="#60A5FA" fontSize="15" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Application Logic</text>
          <text x="326" y="152" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">PHP server endpoints</text>
          <text x="326" y="176" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Order &amp; catalog workflows</text>

          <line x1="519" y1="148" x2="586" y2="148" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          <polygon points="586,143 596,148 586,153" fill="rgba(255,255,255,0.65)" />

          <rect x="598" y="88" width="242" height="120" fill="#12151C" stroke="rgba(255,255,255,0.16)" />
          <text x="620" y="128" fill="#F4F5F7" fontSize="15" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">MySQL Database</text>
          <text x="620" y="152" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Relational persistence</text>
          <text x="620" y="176" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Products, menus &amp; orders</text>
        </svg>
        <p className="text-xs text-[#6B7280]">
          Conceptual architecture map representing the implemented React, PHP, and MySQL stack.
        </p>
      </div>
    );
  }

  if (type === 'pawsley') {
    return (
      <div className="w-full aspect-[16/9] bg-[#0B0D11] border border-white/10 p-6 md:p-10 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-xs text-[#9BA1AE] font-mono tabular-nums">
          <span>Pawsley Platform</span>
          <span>Modular Stack Diagram</span>
        </div>
        <svg viewBox="0 0 880 300" className="w-full h-auto my-auto" role="img" aria-label="Pawsley architecture linking React client components to Supabase backend services.">
          <rect x="70" y="64" width="320" height="172" fill="#12151C" stroke="rgba(255,255,255,0.18)" />
          <text x="100" y="108" fill="#F4F5F7" fontSize="16" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">React Frontend Layer</text>
          <text x="100" y="138" fill="#9BA1AE" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif">Modular UI components</text>
          <text x="100" y="164" fill="#9BA1AE" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif">JavaScript / TypeScript</text>
          <text x="100" y="190" fill="#9BA1AE" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif">Responsive state architecture</text>

          <line x1="390" y1="150" x2="480" y2="150" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="5 5" />
          <polygon points="480,145 492,150 480,155" fill="#3B82F6" />

          <rect x="494" y="64" width="316" height="172" fill="#0F131B" stroke="rgba(59,130,246,0.5)" />
          <text x="524" y="108" fill="#60A5FA" fontSize="16" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Supabase Backend</text>
          <text x="524" y="138" fill="#9BA1AE" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif">Managed database layer</text>
          <text x="524" y="164" fill="#9BA1AE" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif">API &amp; client service SDK</text>
          <text x="524" y="190" fill="#9BA1AE" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif">Built for iterative growth</text>
        </svg>
        <p className="text-xs text-[#6B7280]">
          High-level architecture view reflecting the project’s React and Supabase foundation.
        </p>
      </div>
    );
  }

  if (type === 'unimind') {
    return (
      <div className="w-full aspect-[16/9] bg-[#0B0D11] border border-white/10 p-6 md:p-10 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-xs text-[#9BA1AE] font-mono tabular-nums">
          <span>UniMind — Concept Blueprint</span>
          <span>Proposed Learning Loop</span>
        </div>
        <svg viewBox="0 0 880 300" className="w-full h-auto my-auto" role="img" aria-label="UniMind conceptual learning flow from course PDFs to AI assistant, quizzes, flashcards, and progress tracking.">
          {[
            { x: 30, title: 'Course PDFs', sub: 'Upload & organize', accent: false },
            { x: 245, title: 'AI Assistant', sub: 'Grounded Q&A', accent: true },
            { x: 460, title: 'Active Recall', sub: 'Quizzes & flashcards', accent: false },
            { x: 675, title: 'Study Planning', sub: 'Exam progress', accent: false },
          ].map((box, idx) => (
            <g key={box.title}>
              <rect
                x={box.x}
                y="92"
                width="175"
                height="116"
                fill={box.accent ? '#0F131B' : '#12151C'}
                stroke={box.accent ? 'rgba(59,130,246,0.6)' : 'rgba(255,255,255,0.16)'}
              />
              <text
                x={box.x + 20}
                y="138"
                fill={box.accent ? '#60A5FA' : '#F4F5F7'}
                fontSize="15"
                fontWeight="600"
                fontFamily="Bricolage Grotesque, sans-serif"
              >
                {box.title}
              </text>
              <text
                x={box.x + 20}
                y="166"
                fill="#9BA1AE"
                fontSize="12"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {box.sub}
              </text>
              {idx < 3 && (
                <line
                  x1={box.x + 175}
                  y1="150"
                  x2={box.x + 213}
                  y2="150"
                  stroke={idx === 0 || idx === 1 ? '#3B82F6' : 'rgba(255,255,255,0.3)'}
                  strokeWidth="1.5"
                />
              )}
            </g>
          ))}
        </svg>
        <p className="text-xs text-[#6B7280]">
          Conceptual product diagram only — UniMind is not a completed commercial product.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[16/9] bg-[#0B0D11] border border-white/10 p-6 md:p-10 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-xs text-[#9BA1AE] font-mono tabular-nums">
        <span>Digital Portfolio Device — Experimental Concept</span>
        <span>Hardware / Software Map</span>
      </div>
      <svg viewBox="0 0 880 320" className="w-full h-auto my-auto" role="img" aria-label="Experimental hardware-software diagram connecting custom OS interface, wireless connectivity, media storage, integrated screen, HDMI output, and projector concept.">
        <rect x="305" y="96" width="270" height="128" fill="#0F131B" stroke="rgba(59,130,246,0.55)" />
        <text x="440" y="142" textAnchor="middle" fill="#60A5FA" fontSize="16" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Custom Operating UI</text>
        <text x="440" y="168" textAnchor="middle" fill="#9BA1AE" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">Albums · Video · File organization</text>
        <text x="440" y="190" textAnchor="middle" fill="#6B7280" fontSize="11" fontFamily="JetBrains Mono, monospace">Embedded Interface Concept</text>

        <rect x="44" y="42" width="185" height="68" fill="#12151C" stroke="rgba(255,255,255,0.16)" />
        <text x="136" y="74" textAnchor="middle" fill="#F4F5F7" fontSize="14" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Integrated Screen</text>
        <text x="136" y="95" textAnchor="middle" fill="#9BA1AE" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">Direct viewing surface</text>

        <rect x="44" y="210" width="185" height="68" fill="#12151C" stroke="rgba(255,255,255,0.16)" />
        <text x="136" y="242" textAnchor="middle" fill="#F4F5F7" fontSize="14" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Wireless Link</text>
        <text x="136" y="263" textAnchor="middle" fill="#9BA1AE" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">Album sync concept</text>

        <rect x="651" y="42" width="185" height="68" fill="#12151C" stroke="rgba(255,255,255,0.16)" />
        <text x="743" y="74" textAnchor="middle" fill="#F4F5F7" fontSize="14" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">HDMI Output</text>
        <text x="743" y="95" textAnchor="middle" fill="#9BA1AE" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">External display support</text>

        <rect x="651" y="210" width="185" height="68" fill="#12151C" stroke="rgba(255,255,255,0.16)" />
        <text x="743" y="242" textAnchor="middle" fill="#F4F5F7" fontSize="14" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">Projector Concept</text>
        <text x="743" y="263" textAnchor="middle" fill="#9BA1AE" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">Integrated optical output</text>

        <path d="M229 76 L305 135 M229 244 L305 185 M575 135 L651 76 M575 185 L651 244" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
      </svg>
      <p className="text-xs text-[#6B7280]">
        Experimental product concept exploring physical-digital media presentation.
      </p>
    </div>
  );
}
