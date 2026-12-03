import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import GlassCard from '../components/GlassCard';
import {useRouter} from '../context/RouterContext';

export default function AboutPage() {
  const {navigate} = useRouter();

  return (
    <div className="pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-28 bg-[#1a1a1a]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Hero Editorial Header */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pb-12 sm:pb-16 border-b border-[#f5f5f5]/10"
        >
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b10100] mb-3 sm:mb-4">
              About Us
            </p>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.03]">
              WE ARE BUILT
              <br />
              AROUND GAMING.
            </h1>
            <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/82 leading-relaxed max-w-2xl">
              Namor Global is a South Asian-based gaming-focused organisation dedicated to
              strengthening the gaming ecosystem through community engagement, game testing,
              marketing and esports initiatives.
            </p>
            <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/75 leading-relaxed max-w-2xl">
              We collaborate with game developers, publishers and industry stakeholders to create
              meaningful player experiences, strengthen audience connections and support game
              growth.
            </p>
          </div>

          <div className="lg:col-span-5 flex items-stretch">
            <div
              className="relative w-full rounded-2xl glass-panel-red border border-[#b10100]/30 p-7 sm:p-10 flex flex-col justify-between min-h-[280px] sm:min-h-[340px] overflow-hidden"
            >
              <div className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#f5ebd0]/80">
                <span>Official Identity</span>
                <span>South Asia</span>
              </div>
              <div className="relative z-10 my-8 flex justify-center">
                <img
                  src="/assets/extracted/namor-logo.png"
                  alt="Namor Global Official Logo"
                  className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.8)]"
                />
              </div>
              <div className="relative z-10 pt-4 border-t border-[#f5f5f5]/10 flex items-center justify-between text-xs text-[#f5f5f5]/70">
                <span>Gaming Ecosystem Organisation</span>
                <span className="text-[#f5ebd0] font-semibold">#HereForeDomination</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-12 sm:py-16 border-b border-[#f5f5f5]/10">
          <GlassCard variant="blue" className="p-7 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5ebd0] mb-3">
              Our Vision
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f5f5f5] leading-snug">
              Shaping a connected gaming future.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#f5f5f5]/80 leading-relaxed">
              To contribute to the evolution of the gaming industry by connecting developers,
              players and communities through innovative gaming solutions.
            </p>
          </GlassCard>

          <GlassCard variant="red" className="p-7 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5ebd0] mb-3">
              Our Mission
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f5f5f5] leading-snug">
              Turning collaboration into player impact.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#f5f5f5]/80 leading-relaxed">
              To bridge the gap between game creators and gaming communities through meaningful
              collaboration, execution and industry-driven expertise.
            </p>
          </GlassCard>
        </div>

        {/* Philosophy */}
        <div className="py-12 sm:py-16 border-b border-[#f5f5f5]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b10100] mb-3">
              Our Philosophy
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#f5f5f5] leading-tight">
              MORE THAN AN ORGANISATION.
              <br />
              A PARTNER IN THE GAMING ECOSYSTEM.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/80 leading-relaxed">
            <p>
              We believe every player interaction is an opportunity to learn something valuable.
            </p>
            <p>
              By understanding gaming audiences, supporting communities and creating meaningful
              engagement, we aim to help games build stronger connections with their players.
            </p>
          </div>
        </div>

        {/* Brand Identity */}
        <div className="pt-12 sm:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5ebd0] mb-3">
                Brand Identity
              </p>
              <img
                src="/assets/extracted/namor-logo.png"
                alt="Namor Global Official Logo"
                className="h-14 sm:h-16 w-auto object-contain mb-6"
              />
              <button
                type="button"
                onClick={() => navigate('/team')}
                className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold uppercase tracking-wider text-[#b10100] hover:text-[#f5ebd0] transition-colors cursor-pointer"
              >
                <span>Meet the People Behind the Play</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <GlassCard className="p-7">
                <h3 className="font-stylised text-lg sm:text-xl font-bold text-[#b10100] tracking-wide">
                  HEREFOREDOMINATION.
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#f5f5f5]/78 leading-relaxed">
                  A statement of ambition, commitment and the drive to make an impact in the gaming
                  industry.
                </p>
              </GlassCard>

              <GlassCard className="p-7">
                <h3 className="font-stylised text-lg sm:text-xl font-bold text-[#f5ebd0] tracking-wide">
                  BUILDING BEYOND BOUNDARIES.
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#f5f5f5]/78 leading-relaxed">
                  Our approach to exploring possibilities, creating connections and contributing to
                  the wider gaming ecosystem.
                </p>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
