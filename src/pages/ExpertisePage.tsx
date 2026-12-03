import {ArrowLeft, ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {useRef, useState} from 'react';
import GlassCard from '../components/GlassCard';
import {useRouter} from '../context/RouterContext';
import {EXPERTISE_AREAS} from '../data/namorData';

export default function ExpertisePage() {
  const {navigate} = useRouter();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const jumpToChapter = (idx: number) => {
    const clamped = Math.max(0, Math.min(EXPERTISE_AREAS.length - 1, idx));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({left: card.offsetLeft, behavior: 'smooth'});
    }
  };

  return (
    <div className="pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-28 bg-[#1a1a1a]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl mb-10 sm:mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b10100] mb-3 sm:mb-4">
            Our Expertise
          </p>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.03]">
            GREAT GAMES DESERVE
            <br />
            <span className="text-[#f5ebd0]">GREAT ECOSYSTEMS.</span>
          </h1>
        </motion.div>

        {/* Interactive Chapter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {EXPERTISE_AREAS.map((area, idx) => (
              <button
                key={area.num}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`min-h-[40px] px-3.5 sm:px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  activeIndex === idx
                    ? 'bg-[#b10100] border-[#b10100] text-[#f5f5f5]'
                    : 'bg-[#1a1a1a]/80 border-[#f5f5f5]/15 text-[#f5f5f5]/70 hover:text-[#f5f5f5]'
                }`}
              >
                {area.num} · {area.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 self-end md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => jumpToChapter(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous expertise chapter"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 hover:border-[#b10100] disabled:opacity-35 text-[#f5f5f5] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => jumpToChapter(activeIndex + 1)}
              disabled={activeIndex === EXPERTISE_AREAS.length - 1}
              aria-label="Next expertise chapter"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 hover:border-[#b10100] disabled:opacity-35 text-[#f5f5f5] cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Storytelling Carousel */}
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {EXPERTISE_AREAS.map((area, idx) => (
            <div
              key={area.num}
              onClick={() => setActiveIndex(idx)}
              className="shrink-0 snap-start w-[85vw] sm:w-[520px] lg:w-[600px]"
            >
              <GlassCard
                variant={area.accent === 'blue' || area.accent === 'navy' ? 'blue' : 'red'}
                className="p-6 sm:p-10 h-full flex flex-col justify-between min-h-[340px] sm:min-h-[380px]"
              >
                <div>
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#b10100] tabular-nums">
                    {area.num}
                  </span>
                  <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#f5f5f5]">
                    {area.title}
                  </h2>
                  <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#f5f5f5]/80 leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <div className="mt-7 sm:mt-8 pt-6 border-t border-[#f5f5f5]/12">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#f5ebd0] mb-4">
                    Capabilities
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#f5f5f5]/85">
                    {area.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#b10100] shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="mt-12 sm:mt-16 pt-10 sm:pt-14 border-t border-[#f5f5f5]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#f5f5f5] leading-tight">
              DIFFERENT CHALLENGES.
              <br />
              <span className="text-[#b10100]">ONE DEDICATED GAMING PARTNER.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
            >
              <span>Explore Solutions &amp; Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
