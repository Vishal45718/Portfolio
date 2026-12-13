import React from 'react';
import { ArrowUpRight, BookOpen, Github, Linkedin, Terminal } from 'lucide-react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';

const PROFILE_LINKS = [
  {
    label: 'LinkedIn',
    handle: 'Vishal V',
    href: 'https://www.linkedin.com/in/vishal-v-ab8a2131b/',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    handle: '@Vishal45718',
    href: 'https://github.com/Vishal45718',
    icon: Github,
  },
  {
    label: 'ORCID',
    handle: '0009-0003-0045-4950',
    href: 'https://orcid.org/0009-0003-0045-4950',
    icon: BookOpen,
  },
  {
    label: 'All Repositories',
    handle: '44+ Public Repos',
    href: 'https://github.com/Vishal45718?tab=repositories',
    icon: Terminal,
  },
];

export const ContactFooterSection: React.FC = () => {
  return (
    <footer
      id="contact"
      className="bg-[#0C0C0C] hud-grid border-t border-[#D7E2EA]/20 px-6 md:px-10 py-20 md:py-28"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-12 sm:gap-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <FadeIn delay={0} y={30} className="max-w-3xl">
            <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-[#FF5A1F] mb-3">
              // OPEN TO RESEARCH &amp; SYSTEMS ENGINEERING ROLES
            </span>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight mb-5"
              style={{ fontSize: 'clamp(2.75rem, 8vw, 108px)' }}
            >
              LET&apos;S TALK SYSTEMS.
            </h2>
            <p className="text-[#D7E2EA]/80 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl">
              Open to research collaborations, systems &amp; infrastructure
              engineering roles, and discussions on compilers or distributed ML.
            </p>
          </FadeIn>

          <FadeIn delay={0.15} y={20} className="shrink-0">
            <ContactButton
              href="https://www.linkedin.com/in/vishal-v-ab8a2131b/"
              label="LinkedIn / Connect"
            />
          </FadeIn>
        </div>

        <FadeIn
          delay={0.25}
          y={20}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-[#D7E2EA]/15"
        >
          {PROFILE_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-lg border border-[#D7E2EA]/20 bg-[#101013] px-5 py-4 transition-colors duration-200 hover:border-[#FF5A1F] hover:bg-[#141418]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Icon
                    className="w-5 h-5 text-[#BBCCD7] group-hover:text-[#FF5A1F] transition-colors duration-200 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#D7E2EA]/60">
                      {item.label}
                    </div>
                    <div className="text-sm sm:text-base font-medium text-[#D7E2EA] truncate">
                      {item.handle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#D7E2EA]/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5A1F] shrink-0"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </FadeIn>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider text-[#D7E2EA]/45">
          <span>Vishal Varukolu · IIT Hyderabad CSE &apos;27</span>
          <span>Systems · Backend Infrastructure · Compilers · Applied ML</span>
        </div>
      </div>
    </footer>
  );
};
