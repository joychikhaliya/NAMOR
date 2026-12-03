import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import GlassCard from '../components/GlassCard';
import TeamCard from '../components/TeamCard';
import {useRouter} from '../context/RouterContext';
import {TEAM_MEMBERS} from '../data/namorData';

export default function TeamPage() {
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
            Our Team
          </p>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.03]">
            THE PEOPLE
            <br />
            <span className="text-[#f5ebd0]">BEHIND THE PLAY.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/80 leading-relaxed">
            A team driven by gaming, creativity, strategy and the ambition to make an impact in
            the gaming industry.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <TeamCard key={member.name} member={member} index={idx} />
          ))}
        </div>

        {/* Closing CTA */}
        <GlassCard
          variant="red"
          className="mt-12 sm:mt-16 p-7 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#f5f5f5]">
              COLLABORATE WITH US.
            </h2>
            <p className="mt-3 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/80">
              Reach out to discuss game testing, marketing, community management, esports, or
              creator initiatives.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact', {preselectEnquiry: 'Business Partnerships'})}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
          >
            <span>CONNECT WITH OUR TEAM</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
