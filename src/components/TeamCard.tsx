import {Linkedin} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import type {TeamMember} from '../data/namorData';

interface TeamCardProps {
  member: TeamMember;
  index: number;
}

const ACCENT_BG = {
  red: 'radial-gradient(circle at 50% 30%, rgba(177, 1, 0, 0.28), rgba(26, 26, 26, 0.92) 72%)',
  blue: 'radial-gradient(circle at 50% 30%, rgba(0, 75, 168, 0.3), rgba(26, 26, 26, 0.92) 72%)',
  burgundy: 'radial-gradient(circle at 50% 30%, rgba(127, 1, 31, 0.34), rgba(26, 26, 26, 0.92) 72%)',
};

export default function TeamCard({member, index}: TeamCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.2}}
      transition={{duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1]}}
      className="group rounded-2xl glass-panel border border-[#f5f5f5]/10 hover:border-[#b10100] overflow-hidden transition-colors duration-200 flex flex-col"
    >
      {/* Profile Portrait Container */}
      <div
        className="relative aspect-[4/4] w-full flex flex-col items-center justify-center overflow-hidden border-b border-[#f5f5f5]/10"
        style={{background: ACCENT_BG[member.accent]}}
      >
        {!imgError && member.photoUrl ? (
          <>
            <img
              src={member.photoUrl}
              alt={`${member.name} — ${member.role}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              style={{objectPosition: member.photoPosition}}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/70 via-transparent to-transparent pointer-events-none"
            />
          </>
        ) : (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-4 border border-[#f5f5f5]/8 rounded-xl pointer-events-none"
            />
            <div className="relative z-10 w-20 h-20 rounded-full border border-[#f5f5f5]/20 group-hover:border-[#b10100] bg-[#1a1a1a]/80 flex items-center justify-center transition-colors duration-200">
              <span className="font-display text-2xl font-bold tracking-wider text-[#f5ebd0]">
                {member.initials}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Name & Role */}
      <div className="p-6 flex items-end justify-between gap-4 flex-1">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#f5f5f5] tracking-tight">
            {member.name}
          </h3>
          <p className="mt-1.5 text-sm text-[#f5ebd0]/85">{member.role}</p>
        </div>

        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} LinkedIn`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#f5f5f5]/15 hover:border-[#b10100] text-[#f5f5f5]/70 hover:text-[#f5f5f5] transition-colors shrink-0"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        )}
      </div>
    </motion.article>
  );
}
