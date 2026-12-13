import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import { AnimatedText } from '../components/AnimatedText';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';

const STATS = [
  '44+ GitHub Repos',
  '500+ LeetCode',
  "ACM SIGMETRICS '27",
  'ORCID 0009-0003-0045-4950',
];

const ABOUT_BIO =
  "I'm Vishal Varukolu, a fourth-year Computer Science undergrad at IIT Hyderabad. Most of my time goes into understanding how software behaves under real constraints—whether that's tracking down straggler GPUs in distributed training, optimizing matrix expressions in C++, or building retrieval pipelines that know when to abstain. I care about clean abstractions, automated tests, and measuring before optimizing.";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="min-h-screen relative flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-24 overflow-hidden bg-[#0C0C0C] hud-grid"
    >
      {/* Angular HUD corner brackets & coordinate/build markers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-6 md:left-10 flex items-start gap-3"
      >
        <div className="w-5 h-5 border-t border-l border-[#FF5A1F]/70" />
        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#BBCCD7]/60">
          // 17.5947° N, 78.1230° E · HYDERABAD
        </span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 right-6 md:right-10 flex items-start gap-3"
      >
        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#BBCCD7]/60">
          BUILD // CSE&apos;27
        </span>
        <div className="w-5 h-5 border-t border-r border-[#FF5A1F]/70" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-6 md:left-10 w-5 h-5 border-b border-l border-[#D7E2EA]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-6 md:right-10 w-5 h-5 border-b border-r border-[#D7E2EA]/25"
      />

      {/* Main centered content */}
      <div className="relative z-10 flex flex-col items-center gap-8 sm:gap-10 max-w-4xl">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <AnimatedText
          text={ABOUT_BIO}
          className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[680px]"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />

        {/* 4 sharp angular HUD stat cells */}
        <FadeIn
          delay={0.15}
          y={20}
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-[740px]"
        >
          {STATS.map((stat) => (
            <div
              key={stat}
              className="rounded-md border border-[#D7E2EA]/20 bg-[#101013] px-3.5 py-2.5 text-center font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[#BBCCD7]"
            >
              {stat}
            </div>
          ))}
        </FadeIn>

        <FadeIn delay={0.25} y={20} className="flex flex-wrap items-center justify-center gap-3.5">
          <ContactButton
            href="https://www.linkedin.com/in/vishal-v-ab8a2131b/"
            label="LinkedIn / Connect"
          />
          <a
            href="https://github.com/Vishal45718"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#D7E2EA]/25 bg-[#101013] px-5 py-3 font-mono text-xs sm:text-sm uppercase tracking-wider text-[#D7E2EA] transition-colors duration-200 hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>GitHub @Vishal45718</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
};
