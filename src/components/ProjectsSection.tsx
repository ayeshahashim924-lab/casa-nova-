import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/studioData';

type CategoryFilter = 'All' | 'Living' | 'Bedroom' | 'Kitchen' | 'Office';
const FILTERS: CategoryFilter[] = ['All', 'Living', 'Bedroom', 'Kitchen', 'Office'];

interface TiltCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  isAllView: boolean;
}

const TiltProjectCard: React.FC<TiltCardProps> = ({ project, onSelect, isAllView }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgErr, setImgErr] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.button
      layout
      type="button"
      onClick={() => onSelect(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="View"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 0.1s ease-out',
      }}
      className={`group relative flex w-full overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#151519] text-left transition-all duration-300 hover:border-[#D4AF37]/75 hover:shadow-[0_24px_60px_rgba(212,175,55,0.2)] focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
        isAllView ? project.spanClass : 'md:col-span-1'
      } min-h-[290px] sm:min-h-[340px]`}
    >
      {!imgErr ? (
        <img
          src={project.image}
          alt={`${project.title} — ${project.category} interior in ${project.location}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgErr(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#19191E] via-[#0F3D3E]/50 to-[#0D0D0F]" />
      )}

      {/* Measured contrast scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/92 via-[#0D0D0F]/30 to-transparent transition-opacity duration-300 group-hover:from-[#0D0D0F]/95" />

      {/* Card content */}
      <div className="relative z-10 mt-auto flex w-full items-end justify-between gap-4 p-6 sm:p-7">
        <div>
          <p className="text-xs tracking-[0.16em] uppercase text-[#E0B1A0]">
            {project.category} <span aria-hidden="true">·</span> {project.location}{' '}
            <span aria-hidden="true">·</span> <span className="tabular-nums">{project.area}</span>
          </p>
          <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#F8F3EA] transition-colors group-hover:text-[#F3DC96]">
            {project.title}
          </h3>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#0D0D0F]/70 text-[#D4AF37] transition-all duration-300 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#0D0D0F]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </motion.button>
  );
};

interface ProjectsSectionProps {
  onInquireProject: (projectTitle: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onInquireProject }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const currentIdx = selectedProject
    ? filteredProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const showPrev = () => {
    if (currentIdx === -1) return;
    const prevIdx = (currentIdx - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[prevIdx]);
  };

  const showNext = () => {
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + 1) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIdx]);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section id="projects" className="relative bg-[#0D0D0F] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Filter Bar */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs tracking-[0.24em] uppercase text-[#D4AF37]">
              Selected Works
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-gold-shimmer">
              Featured Residences &amp; Studios
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by space"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#D4AF37]/25 bg-[#15151A] p-1.5 self-start lg:self-auto"
          >
            {FILTERS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  data-cursor=""
                  className={`rounded-lg px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                    active
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#E0B1A0] text-[#0D0D0F]'
                      : 'text-[#B8A99A] hover:text-[#F8F3EA]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry / Bento Gallery */}
        <motion.div
          layout
          className={`mt-12 grid grid-cols-1 gap-6 ${
            activeFilter === 'All'
              ? 'md:grid-cols-3 md:auto-rows-[300px]'
              : 'md:grid-cols-2 lg:grid-cols-2'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <TiltProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
                isAllView={activeFilter === 'All'}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9980] flex items-center justify-center bg-[#0D0D0F]/95 backdrop-blur-xl p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-6xl overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#131317] shadow-2xl lg:grid-cols-12"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project lightbox"
                className="absolute top-4 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0D0D0F]/80 text-[#F8F3EA] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0D0D0F]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* High-res image viewer */}
              <div className="relative bg-[#0D0D0F] lg:col-span-7">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="h-full max-h-[60vh] lg:max-h-[82vh] w-full object-cover"
                />
                {filteredProjects.length > 1 && (
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous project"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F3EA]/25 bg-[#0D0D0F]/75 text-[#F8F3EA] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next project"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F3EA]/25 bg-[#0D0D0F]/75 text-[#F8F3EA] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Project credits & materials */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#E0B1A0]">
                    {selectedProject.category} · {selectedProject.location} ·{' '}
                    <span className="tabular-nums">{selectedProject.area}</span> ·{' '}
                    <span className="tabular-nums">{selectedProject.year}</span>
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-medium text-gold-shimmer">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#F8F3EA]/80">
                    {selectedProject.description}
                  </p>

                  <div className="mt-8 border-t border-[#D4AF37]/20 pt-6">
                    <p className="text-xs tracking-[0.18em] uppercase text-[#D4AF37]">
                      Curated Material Palette
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-[#B8A99A]">
                      {selectedProject.materials.map((mat) => (
                        <li key={mat} className="flex items-center gap-2.5">
                          <span className="h-1 w-4 bg-[#D4AF37]/70" aria-hidden="true" />
                          <span>{mat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProject(null);
                      onInquireProject(title);
                    }}
                    className="w-full rounded-full bg-gradient-to-r from-[#D4AF37] via-[#EBD078] to-[#E0B1A0] px-6 py-3.5 text-sm font-medium text-[#0D0D0F] btn-shimmer transition-opacity hover:opacity-95"
                  >
                    Commission a Similar Space
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
