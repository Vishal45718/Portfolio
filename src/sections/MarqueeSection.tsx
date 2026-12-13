import React, { useEffect, useRef } from 'react';

interface TelemetryTile {
  id: string;
  label: string;
  metric: string;
  visual: React.ReactNode;
}

const ROW_1_TILES: TelemetryTile[] = [
  {
    id: 'trainpulse-wave',
    label: 'TRAINPULSE // DDP',
    metric: '<1% OVERHEAD',
    visual: (
      <svg viewBox="0 0 240 40" className="w-full h-10" aria-hidden="true">
        <path
          d="M0 30 L25 28 L50 31 L75 27 L100 29 L125 26 L146 7 L168 12 L192 27 L218 29 L240 28"
          fill="none"
          stroke="#BBCCD7"
          strokeWidth="1.75"
        />
        <circle cx="146" cy="7" r="3.5" fill="#FF5A1F" />
      </svg>
    ),
  },
  {
    id: 'laop-ast',
    label: 'LAOP // EIGEN DP',
    metric: 'O(N^3) -> OPT',
    visual: (
      <div className="flex items-center justify-between font-mono text-[10px] text-[#BBCCD7]">
        <span className="border border-[#D7E2EA]/20 px-2 py-1 rounded">AST</span>
        <span className="text-[#FF5A1F]">-&gt;</span>
        <span className="border border-[#D7E2EA]/20 px-2 py-1 rounded">DP</span>
        <span className="text-[#FF5A1F]">-&gt;</span>
        <span className="border border-[#FF5A1F]/60 px-2 py-1 rounded text-[#D7E2EA]">C++17</span>
      </div>
    ),
  },
  {
    id: 'seatlock-sql',
    label: 'SEATLOCK // PG16',
    metric: 'ROW LOCKS',
    visual: (
      <div className="font-mono text-[10px] text-[#D7E2EA]/85 border border-[#D7E2EA]/15 bg-[#0C0C0C] px-2.5 py-1.5 rounded truncate">
        SELECT ... FOR UPDATE NOWAIT
      </div>
    ),
  },
  {
    id: 'sonara-hls',
    label: 'SONARA // HLS',
    metric: '370+ TESTS',
    visual: (
      <div className="flex items-end gap-1.5 h-8" aria-hidden="true">
        {[35, 60, 48, 82, 65, 95, 72, 88, 56, 78].map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-sm ${i === 5 ? 'bg-[#FF5A1F]' : 'bg-[#BBCCD7]/45'}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    ),
  },
  {
    id: 'tcp-latency',
    label: 'TCP // POSIX',
    metric: 'P99 2.05MS',
    visual: (
      <div className="flex flex-col gap-1.5 font-mono text-[9px]">
        <div className="flex items-center gap-2">
          <span className="w-6 text-[#BBCCD7]/70">p50</span>
          <div className="flex-1 h-1.5 bg-[#0C0C0C] rounded-sm overflow-hidden">
            <div className="h-full bg-[#BBCCD7]" style={{ width: '38%' }} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-6 text-[#FF5A1F]">p99</span>
          <div className="flex-1 h-1.5 bg-[#0C0C0C] rounded-sm overflow-hidden">
            <div className="h-full bg-[#FF5A1F]" style={{ width: '86%' }} />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'kafka-faiss',
    label: 'RECSYS // KAFKA',
    metric: 'FAISS ANN',
    visual: (
      <div className="h-2 w-full bg-[#0C0C0C] border border-[#D7E2EA]/15 rounded-sm overflow-hidden">
        <div className="h-full bg-gradient-to-r from-[#BBCCD7] to-[#FF5A1F]" style={{ width: '90%' }} />
      </div>
    ),
  },
];

const ROW_2_TILES: TelemetryTile[] = [
  {
    id: 'self-healing-rag',
    label: 'SELF-HEALING RAG',
    metric: '129 PYTEST',
    visual: (
      <div className="flex items-center justify-between font-mono text-[10px] text-[#BBCCD7]">
        <span className="border border-[#D7E2EA]/20 px-2 py-1 rounded">RET</span>
        <span className="text-[#FF5A1F]">-&gt;</span>
        <span className="border border-[#FF5A1F]/60 px-2 py-1 rounded text-[#FF5A1F]">CRITIC</span>
        <span className="text-[#FF5A1F]">-&gt;</span>
        <span className="border border-[#D7E2EA]/20 px-2 py-1 rounded">SYNTH</span>
      </div>
    ),
  },
  {
    id: 'multi-agent',
    label: 'MULTI-AGENT // PG',
    metric: '130+ TESTS',
    visual: (
      <div className="font-mono text-[10px] text-[#D7E2EA]/85 border border-[#D7E2EA]/15 bg-[#0C0C0C] px-2.5 py-1.5 rounded truncate">
        STATE CHECKPOINT // CELERY
      </div>
    ),
  },
  {
    id: 'hybrid-rrf',
    label: 'HYBRID RAG // RRF',
    metric: 'BM25 + DENSE',
    visual: (
      <div className="flex flex-col gap-1.5 font-mono text-[9px]">
        <div className="flex items-center gap-2">
          <span className="w-8 text-[#BBCCD7]/70">BM25</span>
          <div className="flex-1 h-1.5 bg-[#0C0C0C] rounded-sm overflow-hidden">
            <div className="h-full bg-[#BBCCD7]" style={{ width: '68%' }} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-8 text-[#FF5A1F]">RRF</span>
          <div className="flex-1 h-1.5 bg-[#0C0C0C] rounded-sm overflow-hidden">
            <div className="h-full bg-[#FF5A1F]" style={{ width: '94%' }} />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'dat-tutor',
    label: 'DAT TUTOR // M1-M8',
    metric: 'TIMESTAMPED',
    visual: (
      <div className="font-mono text-[10px] text-[#BBCCD7] border border-[#D7E2EA]/15 bg-[#0C0C0C] px-2.5 py-1.5 rounded truncate">
        [14:22] SLIDE_18 // GROUNDED
      </div>
    ),
  },
  {
    id: 'plagiarism-minhash',
    label: 'PLAGIARISM // C++17',
    metric: 'WINNOWING',
    visual: (
      <div className="grid grid-cols-6 gap-1" aria-hidden="true">
        {[true, false, true, false, false, true, false, true, true, false, true, false].map(
          (hit, i) => (
            <div
              key={i}
              className={`h-2.5 rounded-sm ${
                hit ? 'bg-[#FF5A1F]/75' : 'bg-[#D7E2EA]/10'
              }`}
            />
          )
        )}
      </div>
    ),
  },
  {
    id: 'algo-detective',
    label: 'ALGO DETECTIVE // AST',
    metric: 'O(N LOG N)',
    visual: (
      <svg viewBox="0 0 240 36" className="w-full h-9" aria-hidden="true">
        <path
          d="M0 32 Q 90 28 240 4"
          fill="none"
          stroke="#FF5A1F"
          strokeWidth="1.75"
        />
        <path
          d="M0 32 L 240 16"
          fill="none"
          stroke="#BBCCD7"
          strokeOpacity="0.45"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
      </svg>
    ),
  },
];

const ROW_1_TRIPLED = [...ROW_1_TILES, ...ROW_1_TILES, ...ROW_1_TILES];
const ROW_2_TRIPLED = [...ROW_2_TILES, ...ROW_2_TILES, ...ROW_2_TILES];

const TelemetryStripCard: React.FC<{ tile: TelemetryTile }> = ({ tile }) => (
  <div className="w-[290px] sm:w-[340px] h-[130px] sm:h-[145px] rounded-lg border border-[#D7E2EA]/15 bg-[#101013] p-4 flex flex-col justify-between flex-shrink-0">
    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
      <span className="text-[#BBCCD7]/80 truncate">{tile.label}</span>
      <span className="text-[#FF5A1F] font-semibold shrink-0">{tile.metric}</span>
    </div>
    <div>{tile.visual}</div>
  </div>
);

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateTransforms = () => {
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translateX(${offset - 200}px)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`;
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTransforms);
    };

    updateTransforms();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Systems telemetry marquee"
      className="bg-[#0C0C0C] py-16 sm:py-24 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        <div className="-ml-[380px] sm:-ml-[520px]">
          <div
            ref={row1Ref}
            className="flex gap-3 w-max"
            style={{ willChange: 'transform' }}
          >
            {ROW_1_TRIPLED.map((tile, idx) => (
              <TelemetryStripCard key={`row1-${tile.id}-${idx}`} tile={tile} />
            ))}
          </div>
        </div>

        <div className="-ml-[140px] sm:-ml-[200px]">
          <div
            ref={row2Ref}
            className="flex gap-3 w-max"
            style={{ willChange: 'transform' }}
          >
            {ROW_2_TRIPLED.map((tile, idx) => (
              <TelemetryStripCard key={`row2-${tile.id}-${idx}`} tile={tile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
