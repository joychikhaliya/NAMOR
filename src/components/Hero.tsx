import {ArrowDown, ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {useRouter} from '../context/RouterContext';
import {HOME_SERVICE_TILES} from '../data/namorData';

export default function Hero() {
  const {navigate} = useRouter();
  const [mouseNorm, setMouseNorm] = useState({x: 0, y: 0});

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouseNorm({x: nx, y: ny});
  };

  const scrollToEcosystem = () => {
    const el = document.getElementById('ecosystem-overview');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseNorm({x: 0, y: 0})}
      className="relative min-h-[calc(100vh-1rem)] lg:min-h-screen flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-[#1a1a1a]"
    >
      {/* Atmospheric subtle dragon emblem texture from brand identity */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.09] mix-blend-screen transition-transform duration-500 ease-out"
        style={{
          backgroundImage:
            'url(/assets/aistudio/ChatGPT_Image_Nov_18__2026__12_21_54_AM_93acdb52.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translate3d(${(-mouseNorm.x * 14).toFixed(1)}px, ${(-mouseNorm.y * 10).toFixed(1)}px, 0) scale(1.06)`,
        }}
      />

      {/* Cinematic Red & Blue Ambient Lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 76% 42%, rgba(0, 75, 168, 0.24) 0%, rgba(14, 46, 84, 0.16) 28%, transparent 56%), radial-gradient(circle at 18% 72%, rgba(177, 1, 0, 0.22) 0%, rgba(127, 1, 31, 0.14) 32%, transparent 62%), linear-gradient(180deg, rgba(26,26,26,0.45) 0%, #1a1a1a 100%)',
        }}
      />

      {/* Architectural Red Line Elements */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          initial={{scaleX: 0}}
          animate={{scaleX: 1}}
          transition={{duration: 1.1, ease: [0.16, 1, 0.3, 1]}}
          className="absolute top-[18%] sm:top-[22%] left-0 w-32 sm:w-64 h-[1px] bg-gradient-to-r from-[#b10100] to-transparent origin-left"
        />
        <motion.div
          initial={{scaleY: 0}}
          animate={{scaleY: 1}}
          transition={{duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
          className="hidden lg:block absolute top-32 right-[12%] w-[1px] h-56 bg-gradient-to-b from-[#b10100]/70 via-[#004ba8]/40 to-transparent origin-top"
        />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.p
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="text-[11px] sm:text-xs md:text-sm font-medium tracking-[0.18em] sm:tracking-[0.22em] text-[#f5ebd0] uppercase mb-4 sm:mb-5"
            >
              NAMOR GLOBAL | GAMING ECOSYSTEM PARTNER
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="font-display text-[38px] sm:text-6xl lg:text-[64px] xl:text-[74px] font-extrabold tracking-tight text-[#f5f5f5] leading-[1.0]"
            >
              <span className="block">BUILDING</span>
              <span className="block text-[#b10100]">BEYOND</span>
              <span className="block">BOUNDARIES.</span>
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="mt-5 sm:mt-6 font-display text-lg sm:text-2xl font-semibold text-[#f5ebd0] leading-snug max-w-xl"
            >
              Powering Gaming Experiences.
              <br />
              Connecting Communities.
            </motion.p>

            <motion.p
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/78 leading-relaxed max-w-xl"
            >
              Namor Global brings together game testing, marketing, community engagement, esports
              and creator collaborations to help gaming brands connect with players and grow their
              presence.
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1]}}
              className="mt-7 sm:mt-9 flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <button
                type="button"
                onClick={() => navigate('/expertise')}
                className="inline-flex items-center justify-center gap-3 min-h-[48px] px-6 sm:px-7 py-3.5 sm:py-4 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-lg transition-all duration-200 cursor-pointer shadow-[0_14px_34px_rgba(177,1,0,0.38)] whitespace-nowrap"
              >
                <span>EXPLORE OUR EXPERTISE</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center justify-center gap-3 min-h-[48px] px-6 sm:px-7 py-3.5 sm:py-4 bg-[#1a1a1a]/75 hover:bg-[#0e2e54]/50 text-[#f5f5f5] border border-[#f5f5f5]/20 hover:border-[#004ba8] text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap backdrop-blur-md"
              >
                <span>PARTNER WITH US</span>
              </button>
            </motion.div>

            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{delay: 0.45, duration: 0.6}}
              className="mt-8 sm:mt-10 flex items-center gap-4 text-xs tracking-[0.2em] text-[#f5f5f5]/55 uppercase"
            >
              <span className="h-[1px] w-10 bg-[#b10100]" />
              <span>HEREFOREDOMINATION.</span>
            </motion.div>
          </div>

          {/* Right Column: Cinematic Architectural Ecosystem Crest (No Mascot) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              initial={{opacity: 0, y: 24, scale: 0.97}}
              animate={{opacity: 1, y: 0, scale: 1}}
              transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
              className="relative w-full max-w-[460px] rounded-3xl glass-panel border border-[#f5f5f5]/12 p-6 sm:p-8 lg:p-9 overflow-hidden"
              style={{
                transform: `perspective(900px) rotateY(${(mouseNorm.x * 5).toFixed(2)}deg) rotateX(${(-mouseNorm.y * 3).toFixed(2)}deg)`,
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 80% 15%, rgba(0, 75, 168, 0.28) 0%, transparent 55%), radial-gradient(circle at 20% 85%, rgba(177, 1, 0, 0.26) 0%, transparent 55%)',
                }}
              />

              <div className="relative z-10 flex flex-col">
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#f5f5f5]/10">
                  <img
                    src="/assets/extracted/namor-logo.png"
                    alt="Namor Global"
                    className="h-11 sm:h-12 w-auto object-contain"
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5ebd0]/80">
                    South Asia
                  </span>
                </div>

                <div className="py-5 space-y-2.5">
                  {HOME_SERVICE_TILES.map((tile) => (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => navigate('/services')}
                      className="group w-full flex items-center justify-between gap-4 rounded-xl bg-[#1a1a1a]/65 hover:bg-[#7f011f]/20 border border-[#f5f5f5]/8 hover:border-[#b10100]/50 px-4 py-3 text-left transition-colors cursor-pointer min-h-[44px]"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="font-display text-xs font-bold text-[#b10100] tabular-nums shrink-0">
                          {tile.num}
                        </span>
                        <span className="font-display text-xs sm:text-sm font-semibold text-[#f5f5f5] truncate">
                          {tile.shortLabel}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#f5f5f5]/45 group-hover:text-[#f5ebd0] transition-colors shrink-0" />
                    </button>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#f5f5f5]/10 flex items-center justify-between text-xs text-[#f5f5f5]/60">
                  <span>Integrated Ecosystem Support</span>
                  <span className="text-[#f5ebd0] font-semibold">05 Pillars</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 lg:mt-6 flex justify-start">
          <button
            type="button"
            onClick={scrollToEcosystem}
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#f5f5f5]/60 hover:text-[#f5f5f5] transition-colors cursor-pointer py-2 min-h-[44px]"
          >
            <motion.span
              animate={{y: [0, 5, 0]}}
              transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#f5f5f5]/20"
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#b10100]" />
            </motion.span>
            <span>Scroll to Explore Ecosystem</span>
          </button>
        </div>
      </div>
    </section>
  );
}
