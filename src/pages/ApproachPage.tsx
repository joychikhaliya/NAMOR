import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import GlassCard from '../components/GlassCard';
import Timeline from '../components/Timeline';
import {useRouter} from '../context/RouterContext';

export default function ApproachPage() {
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
            Our Approach
          </p>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.03]">
            TURNING IDEAS INTO
            <br />
            <span className="text-[#f5ebd0]">GAMING EXPERIENCES.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/78 leading-relaxed">
            Our proposed five-stage methodology keeps strategy, execution, and player feedback
            connected from initial discovery through continuous refinement.
          </p>
        </motion.div>

        {/* Interactive Five-Stage Timeline */}
        <Timeline />

        {/* Commitment Band */}
        <GlassCard
          variant="red"
          className="mt-12 sm:mt-16 p-7 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5ebd0] mb-2">
              Commitment
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#f5f5f5]">
              YOUR VISION. OUR EXECUTION.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
