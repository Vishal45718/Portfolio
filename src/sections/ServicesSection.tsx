import React from 'react';
import { FadeIn } from '../components/FadeIn';

const FOCUS_DOMAINS = [
  {
    number: '01',
    title: 'Full-Stack & Distributed Systems',
    description:
      'GPU fail-slow localization (<1% overhead on PyTorch DDP), PostgreSQL row-locked reservation engines, Kafka + FAISS streaming pipelines, and Go/Next.js applications.',
  },
  {
    number: '02',
    title: 'AI / ML & Agentic Retrieval',
    description:
      'Self-healing RAG pipelines with critic gating, stateful LangGraph multi-agent runtimes, hybrid BM25 + RRF search, multimodal lecture indexing, and Xception + LSTM vision models.',
  },
  {
    number: '03',
    title: 'Compilers, Algorithms & Tooling',
    description:
      'Eigen C++ linear-algebra compilers with matrix-chain DP, Winnowing/MinHash plagiarism detection, AST complexity analysis, C++ TCP socket benchmarks, and 500+ DSA solutions.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="focus"
      className="bg-white text-[#0C0C0C] rounded-t-[28px] sm:rounded-t-[36px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Domains
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {FOCUS_DOMAINS.map((domain, index) => (
          <FadeIn key={domain.number} delay={index * 0.1} y={30}>
            <div
              className={`flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-t ${
                index === FOCUS_DOMAINS.length - 1 ? 'border-b' : ''
              }`}
              style={{ borderColor: 'rgba(12, 12, 12, 0.15)' }}
            >
              <span
                className="font-black leading-none text-[#0C0C0C] shrink-0 sm:w-[170px] md:w-[220px]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {domain.number}
              </span>

              <div className="flex flex-col gap-2 sm:gap-3">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#0C0C0C]">
                  {domain.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg font-normal leading-relaxed text-[#0C0C0C]/75">
                  {domain.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
