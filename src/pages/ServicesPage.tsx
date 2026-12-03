import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import GlassCard from '../components/GlassCard';
import {useRouter} from '../context/RouterContext';
import {DETAILED_SERVICES} from '../data/namorData';

export default function ServicesPage() {
  const {navigate} = useRouter();

  return (
    <div className="pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-28 bg-[#1a1a1a]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b10100] mb-3 sm:mb-4">
            Solutions &amp; Services
          </p>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.03]">
            FOCUSED GAMING
            <br />
            <span className="text-[#f5ebd0]">CAPABILITIES.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/78 leading-relaxed">
            Five distinct service pillars built to support game studios, publishers, and gaming
            brands across player validation, growth, community, esports, and creators.
          </p>
        </motion.div>

        {/* Five Distinct Service Sections */}
        <div className="space-y-8 sm:space-y-10">
          {DETAILED_SERVICES.map((service, idx) => {
            const isBlue = service.accent === 'blue' || service.accent === 'navy';
            return (
              <motion.section
                key={service.id}
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{duration: 0.55, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1]}}
                className="group relative rounded-3xl border border-[#f5f5f5]/10 hover:border-[#b10100]/60 transition-colors overflow-hidden p-6 sm:p-10 lg:p-12"
                style={{
                  background: isBlue
                    ? 'linear-gradient(135deg, rgba(14, 46, 84, 0.28) 0%, rgba(26, 26, 26, 0.95) 65%)'
                    : 'linear-gradient(135deg, rgba(127, 1, 31, 0.24) 0%, rgba(26, 26, 26, 0.95) 65%)',
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left: Number, Category, Animated Headline & CTA */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-5">
                      <span
                        className={`font-display text-2xl sm:text-4xl font-extrabold tabular-nums ${
                          isBlue ? 'text-[#004ba8]' : 'text-[#b10100]'
                        }`}
                      >
                        {service.num}.
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5ebd0]">
                        {service.category}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#f5f5f5] leading-[1.08]">
                      {service.headlineLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </h2>

                    <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/78 leading-relaxed max-w-2xl">
                      {service.description}
                    </p>

                    <div className="mt-7 sm:mt-8">
                      <button
                        type="button"
                        onClick={() =>
                          navigate('/contact', {preselectEnquiry: service.enquiryType})
                        }
                        className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                      >
                        <span>DISCUSS THIS SERVICE</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Right: Glassmorphism Information Panel */}
                  <div className="lg:col-span-5">
                    <GlassCard
                      variant={isBlue ? 'blue' : 'red'}
                      className="p-6 sm:p-8"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5ebd0] mb-5">
                        Included Services
                      </p>
                      <ul className="space-y-3.5 text-sm sm:text-base text-[#f5f5f5]/88">
                        {service.services.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${
                                isBlue ? 'bg-[#004ba8]' : 'bg-[#b10100]'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </div>
                </div>
              </motion.section>
            );
          })}
        </div>

        {/* Closing CTA */}
        <GlassCard
          variant="red"
          className="mt-12 sm:mt-16 p-7 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#f5f5f5]">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="mt-3 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/80">
              Let&apos;s identify the right gaming solutions for your goals.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
          >
            <span>DISCUSS YOUR PROJECT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
