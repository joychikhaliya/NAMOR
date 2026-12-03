import {ArrowLeft, ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {useRef} from 'react';
import GlassCard from '../components/GlassCard';
import Hero from '../components/Hero';
import ProjectCarousel from '../components/ProjectCarousel';
import ServiceCard from '../components/ServiceCard';
import {useRouter} from '../context/RouterContext';
import {EXPERTISE_AREAS, HOME_SERVICE_TILES} from '../data/namorData';

export default function HomePage() {
  const {navigate} = useRouter();
  const servicesTrackRef = useRef<HTMLDivElement | null>(null);

  const scrollServices = (direction: 'left' | 'right') => {
    const track = servicesTrackRef.current;
    if (!track) return;
    const step = Math.max(300, track.clientWidth * 0.72);
    track.scrollBy({left: direction === 'right' ? step : -step, behavior: 'smooth'});
  };

  return (
    <div>
      {/* 1. Cinematic Hero */}
      <Hero />

      {/* 2. Introduction / What We Do */}
      <section
        id="ecosystem-overview"
        className="relative py-16 sm:py-20 lg:py-28 border-t border-[#f5f5f5]/10 bg-[#1a1a1a]"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b10100] mb-3">
                What We Do
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.06]">
                ONE ECOSYSTEM.
                <br />
                MULTIPLE POSSIBILITIES.
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/78 leading-relaxed">
                We provide gaming-focused support across five core areas, helping developers,
                publishers and gaming brands strengthen their player experiences and audience
                connections.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollServices('left')}
                aria-label="Scroll services left"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 hover:border-[#b10100] text-[#f5f5f5] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollServices('right')}
                aria-label="Scroll services right"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 hover:border-[#b10100] text-[#f5f5f5] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Horizontal Service Carousel */}
          <div
            ref={servicesTrackRef}
            className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {HOME_SERVICE_TILES.map((tile) => (
              <div
                key={tile.id}
                className="shrink-0 snap-start w-[82vw] sm:w-[330px] lg:w-[345px]"
              >
                <ServiceCard tile={tile} onSelect={() => navigate('/services')} />
              </div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 min-h-[44px] px-2 text-xs font-semibold uppercase tracking-wider text-[#f5ebd0] hover:text-[#b10100] transition-colors cursor-pointer"
            >
              <span>Explore Solutions &amp; Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Why Namor Global? Editorial Split-Screen (No Mascot) */}
      <section
        className="relative py-16 sm:py-20 lg:py-28 border-t border-[#f5f5f5]/10 overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 80% 50%, rgba(14, 46, 84, 0.28) 0%, rgba(26, 26, 26, 1) 68%)',
        }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Content */}
            <motion.div
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#004ba8] mb-3">
                Why Namor Global
              </p>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#f5f5f5] leading-[1.05]">
                GREAT GAMES DESERVE
                <br />
                <span className="text-[#f5ebd0]">GREAT ECOSYSTEMS.</span>
              </h2>

              <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/82 leading-relaxed max-w-xl">
                Building a successful game goes beyond development. It requires understanding
                players, validating experiences, building communities and creating meaningful
                visibility.
              </p>
              <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/75 leading-relaxed max-w-xl">
                We help bridge that gap through practical gaming solutions and industry-driven
                execution.
              </p>

              <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3.5 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  <span>About Namor Global</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/approach')}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 border border-[#f5f5f5]/20 hover:border-[#004ba8] text-[#f5f5f5] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  <span>Our Approach</span>
                </button>
              </div>
            </motion.div>

            {/* Right Column: Editorial Ecosystem Architecture Matrix */}
            <div className="lg:col-span-5 flex items-stretch">
              <GlassCard
                variant="blue"
                className="w-full p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5ebd0] mb-4">
                    Four Ecosystem Pillars
                  </p>
                  <div className="space-y-4">
                    {EXPERTISE_AREAS.map((area) => (
                      <button
                        key={area.num}
                        type="button"
                        onClick={() => navigate('/expertise')}
                        className="group w-full text-left flex items-start gap-4 p-3.5 rounded-xl bg-[#1a1a1a]/60 hover:bg-[#1a1a1a]/90 border border-[#f5f5f5]/8 hover:border-[#004ba8]/60 transition-colors cursor-pointer"
                      >
                        <span className="font-display text-lg font-extrabold text-[#b10100] tabular-nums shrink-0 mt-0.5">
                          {area.num}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-sm sm:text-base font-bold text-[#f5f5f5] group-hover:text-[#f5ebd0] transition-colors">
                            {area.title}
                          </p>
                          <p className="mt-1 text-xs sm:text-sm text-[#f5f5f5]/70 line-clamp-2">
                            {area.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#f5f5f5]/10 flex items-center justify-between text-xs text-[#f5f5f5]/60">
                  <span>Player-First Strategy</span>
                  <button
                    type="button"
                    onClick={() => navigate('/expertise')}
                    className="inline-flex items-center gap-1.5 text-[#f5ebd0] hover:text-[#b10100] font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    <span>Explore Expertise</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Project References Preview */}
      <section className="relative py-16 sm:py-20 lg:py-28 border-t border-[#f5f5f5]/10 bg-[#1a1a1a]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b10100] mb-3">
                Our Work
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.06]">
                EXPERIENCE THAT
                <br />
                SPEAKS FOR ITSELF.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('/work')}
              className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold uppercase tracking-wider text-[#f5ebd0] hover:text-[#b10100] transition-colors cursor-pointer self-start lg:self-end"
            >
              <span>View Full Showcase</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <ProjectCarousel compact />
        </div>
      </section>

      {/* 5. Closing Conversion Band */}
      <section
        className="relative py-16 sm:py-20 lg:py-24 border-t border-[#f5f5f5]/10 overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, rgba(127, 1, 31, 0.25) 0%, rgba(26, 26, 26, 1) 52%, rgba(14, 46, 84, 0.24) 100%)',
        }}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f5ebd0] mb-3">
              Your Vision. Our Execution.
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#f5f5f5] leading-tight">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/78">
              Let&apos;s identify the right gaming solutions for your goals.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shrink-0 self-start lg:self-auto shadow-[0_14px_34px_rgba(177,1,0,0.35)]"
          >
            <span>DISCUSS YOUR PROJECT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
