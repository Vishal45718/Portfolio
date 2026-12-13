import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategoryId,
  ProjectGlyphType,
  ProjectItem,
} from '../data/projects';

type FilterTabId = 'all' | ProjectCategoryId;

function chunkPairs<T>(items: T[]): T[][] {
  const pairs: T[][] = [];
  for (let i = 0; i < items.length; i += 2) {
    pairs.push(items.slice(i, i + 2));
  }
  return pairs;
}

const MicroGlyph: React.FC<{ type: ProjectGlyphType }> = ({ type }) => {
  if (type === 'sparkline') {
    return (
      <svg viewBox="0 0 44 16" className="w-11 h-4 shrink-0" aria-hidden="true">
        <path
          d="M1 12 L10 10 L18 13 L26 4 L34 8 L43 5"
          fill="none"
          stroke="#BBCCD7"
          strokeWidth="1.5"
        />
        <circle cx="26" cy="4" r="2" fill="#FF5A1F" />
      </svg>
    );
  }
  if (type === 'pipeline') {
    return (
      <svg viewBox="0 0 44 16" className="w-11 h-4 shrink-0" aria-hidden="true">
        <line x1="6" y1="8" x2="38" y2="8" stroke="#BBCCD7" strokeOpacity="0.4" strokeWidth="1.2" />
        <rect x="2" y="5" width="6" height="6" fill="#BBCCD7" />
        <rect x="19" y="5" width="6" height="6" fill="#FF5A1F" />
        <rect x="36" y="5" width="6" height="6" fill="#BBCCD7" />
      </svg>
    );
  }
  if (type === 'bars') {
    return (
      <svg viewBox="0 0 44 16" className="w-11 h-4 shrink-0" aria-hidden="true">
        <rect x="3" y="8" width="5" height="7" fill="#BBCCD7" fillOpacity="0.45" />
        <rect x="11" y="5" width="5" height="10" fill="#BBCCD7" fillOpacity="0.7" />
        <rect x="19" y="2" width="5" height="13" fill="#FF5A1F" />
        <rect x="27" y="6" width="5" height="9" fill="#BBCCD7" fillOpacity="0.6" />
        <rect x="35" y="4" width="5" height="11" fill="#BBCCD7" fillOpacity="0.85" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 44 16" className="w-11 h-4 shrink-0" aria-hidden="true">
      <rect x="4" y="2" width="5" height="5" fill="#FF5A1F" />
      <rect x="12" y="2" width="5" height="5" fill="#BBCCD7" fillOpacity="0.25" />
      <rect x="20" y="2" width="5" height="5" fill="#BBCCD7" fillOpacity="0.6" />
      <rect x="28" y="2" width="5" height="5" fill="#BBCCD7" fillOpacity="0.25" />
      <rect x="4" y="9" width="5" height="5" fill="#BBCCD7" fillOpacity="0.3" />
      <rect x="12" y="9" width="5" height="5" fill="#FF5A1F" />
      <rect x="20" y="9" width="5" height="5" fill="#BBCCD7" fillOpacity="0.25" />
      <rect x="28" y="9" width="5" height="5" fill="#BBCCD7" fillOpacity="0.7" />
    </svg>
  );
};

interface ProjectCardProps {
  project: ProjectItem;
  pairIndex: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, pairIndex }) => {
  const rankLabel = `#${String(project.rank).padStart(2, '0')}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min(pairIndex * 0.05, 0.2),
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="rounded-lg border border-[#D7E2EA]/20 hover:border-[#FF5A1F]/70 bg-[#101013] p-5 flex flex-col justify-between transition-colors duration-200"
    >
      <div>
        {/* Top strip: monospace rank + category on left, micro-glyph + Repo button on right */}
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#BBCCD7]/80 truncate">
            {rankLabel} · {project.categoryLabel}
          </span>

          <div className="flex items-center gap-2.5 shrink-0">
            <MicroGlyph type={project.glyph} />
            <LiveProjectButton
              href={project.url}
              label={project.buttonLabel ?? 'Repo'}
            />
          </div>
        </div>

        {/* Body: clickable title + concise 2-line description */}
        <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#D7E2EA] leading-snug mb-2">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF5A1F] transition-colors duration-150"
          >
            {project.title}
          </a>
        </h3>

        <p className="text-xs sm:text-sm text-[#D7E2EA]/75 leading-relaxed line-clamp-2 mb-4">
          {project.description}
        </p>
      </div>

      {/* Footer strip: compact tech stack tags + concrete metric/artifact pill */}
      <div className="border-t border-[#D7E2EA]/10 pt-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#D7E2EA]/15 bg-[#0C0C0C] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#D7E2EA]/75"
            >
              {tech}
            </span>
          ))}
        </div>

        <span className="rounded border border-[#FF5A1F]/45 bg-[#FF5A1F]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FF5A1F] shrink-0">
          {project.metric}
        </span>
      </div>
    </motion.article>
  );
};

export const ProjectsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTabId>('all');

  const tabs: { id: FilterTabId; label: string }[] = useMemo(
    () => [
      { id: 'all', label: `All (${PROJECTS.length})` },
      ...PROJECT_CATEGORIES.map((cat) => ({
        id: cat.id as FilterTabId,
        label: cat.label,
      })),
    ],
    []
  );

  const visibleCategories = useMemo(
    () =>
      activeTab === 'all'
        ? PROJECT_CATEGORIES
        : PROJECT_CATEGORIES.filter((cat) => cat.id === activeTab),
    [activeTab]
  );

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] hud-grid rounded-t-[28px] sm:rounded-t-[36px] -mt-8 sm:-mt-10 relative z-10 px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-24 sm:pb-32"
    >
      <div className="max-w-7xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-8 sm:mb-10"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Projects
          </h2>
        </FadeIn>

        {/* Sharp HUD Category Filter Bar */}
        <FadeIn
          delay={0.1}
          y={20}
          className="flex justify-center mb-14 sm:mb-16"
        >
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-[#D7E2EA]/20 bg-[#101013] p-1.5"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-md px-4 sm:px-5 py-2 text-xs sm:text-sm font-mono uppercase tracking-wider transition-colors duration-200 ${
                    isActive
                      ? 'text-[#0C0C0C] font-bold'
                      : 'text-[#D7E2EA]/75 font-medium hover:text-[#D7E2EA]'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeProjectCategoryPill"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-md bg-[#FF5A1F]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10 whitespace-nowrap">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Categorized Paired "This & That" Showcase Blocks */}
        <div className="flex flex-col gap-16 sm:gap-20">
          {visibleCategories.map((category) => {
            const categoryProjects = PROJECTS.filter(
              (project) => project.category === category.id
            );
            const pairs = chunkPairs(categoryProjects);

            return (
              <div key={`${activeTab}-${category.id}`} className="flex flex-col gap-6">
                <FadeIn delay={0.05} y={20}>
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#D7E2EA]/15 pb-4">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#D7E2EA]">
                        {category.heading}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#D7E2EA]/65 mt-1.5 max-w-3xl">
                        {category.subtitle}
                      </p>
                    </div>

                    <span className="self-start md:self-end rounded border border-[#D7E2EA]/20 bg-[#101013] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#BBCCD7] shrink-0">
                      {categoryProjects.length} PROJECTS
                    </span>
                  </div>
                </FadeIn>

                <div className="flex flex-col gap-5">
                  {pairs.map((pair, pairIdx) => (
                    <div
                      key={`${category.id}-pair-${pairIdx}`}
                      className="grid grid-cols-1 lg:grid-cols-2 gap-5"
                    >
                      {pair.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          pairIndex={pairIdx}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Single All Repositories footer strip */}
        <FadeIn
          delay={0.1}
          y={16}
          className="mt-14 sm:mt-16 pt-8 border-t border-[#D7E2EA]/15 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="font-mono text-xs sm:text-sm text-[#D7E2EA]/70">
            // 44+ PUBLIC REPOSITORIES INCLUDING DSA, COURSEWORK &amp; EXPERIMENTS
          </p>
          <LiveProjectButton
            href="https://github.com/Vishal45718?tab=repositories"
            label="All Repositories"
          />
        </FadeIn>
      </div>
    </section>
  );
};
