import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import GlassCard from '../components/GlassCard';
import ProjectCarousel from '../components/ProjectCarousel';
import {useRouter} from '../context/RouterContext';
import {EXPERIENCE_BRINGS} from '../data/namorData';

export default function WorkPage() {
  const {navigate} = useRouter();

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
            Our Work
          </p>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.03]">
            EXPERIENCE THAT
            <br />
            <span className="text-[#f5ebd0]">SPEAKS FOR ITSELF.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/80 leading-relaxed">
            Our journey has involved working across gaming projects, collaborating with industry
            stakeholders and contributing to different aspects of the gaming ecosystem.
          </p>
        </motion.div>

        {/* Horizontal Project Carousel */}
        <ProjectCarousel />

        {/* What We Bring From Our Experience */}
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-[#f5f5f5]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5ebd0] mb-3">
              Perspective &amp; Capability
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#f5f5f5] leading-tight">
              WHAT WE BRING FROM
              <br />
              OUR EXPERIENCE
            </h2>
          </div>

          <div className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-9">
              <ul className="space-y-4 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/85">
                {EXPERIENCE_BRINGS.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 pb-4 border-b border-[#f5f5f5]/8 last:border-b-0 last:pb-0"
                  >
                    <span className="font-display text-sm font-bold text-[#b10100] tabular-nums mt-1">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>

        {/* Closing */}
        <div className="mt-12 sm:mt-16 pt-10 sm:pt-14 border-t border-[#f5f5f5]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#f5f5f5] leading-tight">
            EVERY COLLABORATION ADDS EXPERIENCE.
            <br />
            <span className="text-[#b10100]">EVERY EXPERIENCE BUILDS CAPABILITY.</span>
          </h2>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
