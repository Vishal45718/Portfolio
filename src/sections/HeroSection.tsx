import React, { useState } from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { Magnet } from '../components/Magnet';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Focus', href: '#focus' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

interface PipelineNode {
  id: string;
  code: string;
  label: string;
  stack: string;
  detail: string;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: 'ingest',
    code: '01',
    label: 'INGEST & LOCK',
    stack: 'Kafka · FastAPI · PostgreSQL',
    detail:
      'SeatLock & Sonara — Row-level SQL locking, idempotent retries, Kafka streams, and Redis caching.',
  },
  {
    id: 'compile',
    code: '02',
    label: 'COMPILE & KERNEL',
    stack: 'C++17 · AST · Eigen DP',
    detail:
      'LAOP Compiler — Dimension validation and matrix-chain DP emitting optimized Eigen C++ code.',
  },
  {
    id: 'retrieve',
    code: '03',
    label: 'RETRIEVE & CRITIQUE',
    stack: 'LangGraph · ChromaDB · BM25',
    detail:
      'Self-Healing RAG — Query reformulation, hybrid RRF search, and grounded synthesis verified by 129 tests.',
  },
  {
    id: 'monitor',
    code: '04',
    label: 'CLUSTER MONITOR',
    stack: 'PyTorch DDP · CUSUM · MAD',
    detail:
      'TrainPulse — Iteration-time anomaly detection isolating slow GPU workers with <1% overhead on Llama-3-8B.',
  },
];

export const HeroSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const current = PIPELINE_NODES[activeIdx];

  return (
    <section
      id="hero"
      className="relative min-h-screen lg:h-screen flex flex-col bg-[#0C0C0C] hud-grid"
      style={{ overflowX: 'clip' }}
    >
      {/* Top navigation */}
      <FadeIn as="header" delay={0} y={-20} className="relative z-20">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-colors duration-200 hover:text-[#FF5A1F]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Hero display heading */}
      <div className="overflow-hidden relative z-20 mt-5 sm:mt-4 md:-mt-2">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[12.5vw] sm:text-[13.5vw] md:text-[14.5vw] lg:text-[15.5vw] select-none">
            Hi, i&apos;m vishal
          </h1>
        </FadeIn>
      </div>

      {/* Interactive 4-stage Systems & AI pipeline diagram inside Magnet */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-6">
        <Magnet
          padding={140}
          strength={4}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          wrapperClassName="w-[92vw] max-w-[640px]"
        >
          <FadeIn delay={0.45} y={24}>
            <div className="relative border border-[#D7E2EA]/25 bg-[#101013]/95 p-5 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
              {/* Corner crosshair ticks */}
              <span aria-hidden="true" className="pointer-events-none absolute -top-2.5 -left-1.5 font-mono text-xs text-[#FF5A1F]">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -top-2.5 -right-1.5 font-mono text-xs text-[#FF5A1F]">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -left-1.5 font-mono text-xs text-[#FF5A1F]">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -right-1.5 font-mono text-xs text-[#FF5A1F]">+</span>

              {/* Header strip */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#D7E2EA]/15">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#BBCCD7]">
                  SYSTEM ARCHITECTURE // CLICK OR HOVER A NODE TO INSPECT
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#FF5A1F] shrink-0">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#FF5A1F]" />
                  4 STAGES
                </span>
              </div>

              {/* Animated SVG signal line connecting the 4 nodes */}
              <div className="hidden md:block relative h-4 -mb-2 px-12" aria-hidden="true">
                <svg viewBox="0 0 500 16" className="w-full h-full overflow-visible">
                  <line
                    x1="0"
                    y1="8"
                    x2="500"
                    y2="8"
                    stroke="rgba(187, 204, 215, 0.25)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="0"
                    y1="8"
                    x2={activeIdx * 166.6}
                    y2="8"
                    stroke="#FF5A1F"
                    strokeWidth="1.5"
                  />
                  <circle r="3.5" fill="#FF5A1F">
                    <animateMotion
                      dur="3.2s"
                      repeatCount="indefinite"
                      path="M 0 8 L 500 8"
                    />
                  </circle>
                </svg>
              </div>

              {/* 4 Connected Interactive Nodes */}
              <div
                role="tablist"
                aria-label="Systems architecture stages"
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5"
              >
                {PIPELINE_NODES.map((node, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className={`text-left rounded-md border p-3 transition-colors duration-150 ${
                        isActive
                          ? 'border-[#FF5A1F] bg-[#FF5A1F]/10'
                          : 'border-[#D7E2EA]/15 bg-[#0C0C0C]/80 hover:border-[#BBCCD7]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span
                          className={`font-mono text-[10px] font-bold tracking-widest ${
                            isActive ? 'text-[#FF5A1F]' : 'text-[#BBCCD7]/65'
                          }`}
                        >
                          [{node.code}]
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 ${
                            isActive ? 'bg-[#FF5A1F]' : 'bg-[#D7E2EA]/25'
                          }`}
                        />
                      </div>
                      <div className="text-xs font-bold uppercase tracking-wide text-[#D7E2EA] leading-tight">
                        {node.label}
                      </div>
                      <div className="font-mono text-[10px] text-[#BBCCD7]/70 mt-1 leading-snug">
                        {node.stack}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Live Inspector Panel */}
              <div className="mt-3.5 rounded-md border border-[#D7E2EA]/15 bg-[#0C0C0C]/90 px-3.5 py-3 min-h-[60px] flex items-center">
                <p className="font-mono text-xs text-[#D7E2EA]/90 leading-relaxed">
                  <span className="text-[#FF5A1F] font-semibold mr-2">
                    [{current.code}]
                  </span>
                  {current.detail}
                </p>
              </div>
            </div>
          </FadeIn>
        </Magnet>
      </div>

      {/* Bottom tagline and primary CTA */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20 gap-4">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[300px] sm:max-w-[380px] md:max-w-[440px]"
            style={{ fontSize: 'clamp(0.75rem, 1.15vw, 1.1rem)' }}
          >
            4th-year cse student at iit hyderabad. i build backend systems, compilers, and applied ml tools.
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} className="flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href="https://github.com/Vishal45718"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#BBCCD7]/80 hover:text-[#FF5A1F] transition-colors duration-200 border border-[#D7E2EA]/20 rounded-md px-3 py-2.5 bg-[#101013]"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>github.com/Vishal45718</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>

          <ContactButton
            href="https://www.linkedin.com/in/vishal-v-ab8a2131b/"
            label="LinkedIn / Connect"
          />
        </FadeIn>
      </div>
    </section>
  );
};
