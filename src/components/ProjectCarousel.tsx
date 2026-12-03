import {ArrowLeft, ArrowRight, ArrowUpRight, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useRef, useState} from 'react';
import {useRouter} from '../context/RouterContext';
import {PROJECT_REFERENCES, type ProjectReference} from '../data/namorData';

interface ProjectCarouselProps {
  compact?: boolean;
}

function ProjectVisualPlate({project}: {project: ProjectReference}) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(circle at 75% 25%, ${project.accentColor}55 0%, ${project.secondaryColor}40 42%, #141414 100%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-10 mix-blend-screen"
        style={{
          backgroundImage:
            'url(/assets/aistudio/ChatGPT_Image_Nov_18__2026__12_21_54_AM_93acdb52.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <svg
        viewBox="0 0 600 400"
        className="absolute inset-0 w-full h-full opacity-25"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="80" x2="600" y2="80" stroke="#f5f5f5" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="0" y1="320" x2="600" y2="320" stroke="#f5f5f5" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="420" y1="0" x2="420" y2="400" stroke="#f5f5f5" strokeOpacity="0.12" strokeWidth="1" />
        <polygon
          points="420,90 520,150 520,270 420,330 320,270 320,150"
          fill="none"
          stroke={project.accentColor}
          strokeWidth="1.5"
        />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#1a1a1a]/55 to-transparent" />
    </div>
  );
}

export default function ProjectCarousel({compact = false}: ProjectCarouselProps) {
  const {navigate} = useRouter();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectReference | null>(null);
  const dragState = useRef({isDown: false, startX: 0, scrollLeft: 0, moved: false});

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(PROJECT_REFERENCES.length - 1, index));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({left: card.offsetLeft, behavior: 'smooth'});
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    let closest = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - track.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handlePointerUp = () => {
    dragState.current.isDown = false;
  };

  return (
    <div className="relative">
      {/* Carousel Controls */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          {PROJECT_REFERENCES.map((proj, idx) => (
            <button
              key={proj.slug}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`View ${proj.title}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? 'w-10 bg-[#b10100]'
                  : 'w-2.5 bg-[#f5f5f5]/25 hover:bg-[#f5f5f5]/50'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous project"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 bg-[#1a1a1a]/80 text-[#f5f5f5] hover:border-[#b10100] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === PROJECT_REFERENCES.length - 1}
            aria-label="Next project"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 bg-[#1a1a1a]/80 text-[#f5f5f5] hover:border-[#b10100] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Draggable Track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 select-none cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PROJECT_REFERENCES.map((project) => (
          <motion.article
            key={project.slug}
            whileHover={{y: -4}}
            transition={{duration: 0.2}}
            onClick={() => {
              if (!dragState.current.moved) {
                setSelectedProject(project);
              }
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedProject(project);
              }
            }}
            className={`group relative shrink-0 snap-start rounded-2xl border border-[#f5f5f5]/12 hover:border-[#b10100] overflow-hidden cursor-pointer transition-colors duration-200 ${
              compact
                ? 'w-[84vw] sm:w-[420px] lg:w-[480px] min-h-[320px] sm:min-h-[340px]'
                : 'w-[85vw] sm:w-[500px] lg:w-[580px] min-h-[360px] sm:min-h-[410px]'
            } flex flex-col justify-between p-6 sm:p-9`}
          >
            <ProjectVisualPlate project={project} />

            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="font-display text-xs sm:text-sm font-semibold tracking-widest text-[#f5ebd0] tabular-nums">
                {project.index} · {project.genreLabel}
              </span>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#f5f5f5]/20 bg-[#1a1a1a]/60 group-hover:bg-[#b10100] group-hover:border-[#b10100] text-[#f5f5f5] transition-colors shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <div className="relative z-10 mt-12 sm:mt-16">
              <p className="text-xs text-[#f5f5f5]/60 mb-2">{project.referenceStatus}</p>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#f5f5f5] tracking-tight group-hover:text-[#f5ebd0] transition-colors">
                {project.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#f5f5f5]/78 leading-relaxed max-w-lg">
                {project.summary}
              </p>
              <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#b10100] group-hover:text-[#f5ebd0] transition-colors">
                <span>View Reference Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{opacity: 0, y: 20, scale: 0.97}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 12, scale: 0.97}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative w-full max-w-2xl rounded-2xl glass-panel border border-[#f5f5f5]/15 overflow-hidden p-6 sm:p-10 my-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project detail"
                className="absolute top-5 right-5 inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 hover:border-[#b10100] text-[#f5f5f5] cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="text-xs font-medium uppercase tracking-widest text-[#f5ebd0] pr-12">
                {selectedProject.index} · {selectedProject.genreLabel}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-[#f5f5f5]"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-2 text-xs text-[#f5f5f5]/55">{selectedProject.referenceStatus}</p>

              <p className="mt-6 text-sm sm:text-base text-[#f5f5f5]/85 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="mt-6 pt-6 border-t border-[#f5f5f5]/10">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#f5f5f5]/55 mb-3">
                  Ecosystem Context
                </p>
                <ul className="space-y-2 text-sm text-[#f5f5f5]/80">
                  {selectedProject.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#b10100] shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-xl bg-[#1a1a1a]/75 border border-[#f5f5f5]/10 p-4 text-xs sm:text-sm text-[#f5ebd0]/80 leading-relaxed">
                {selectedProject.editableScopeNote}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null);
                    navigate('/contact', {preselectEnquiry: 'Business Partnerships'});
                  }}
                  className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-3 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  <span>Discuss a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-[44px] text-xs uppercase tracking-wider text-[#f5f5f5]/65 hover:text-[#f5f5f5] cursor-pointer py-2 px-4"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
