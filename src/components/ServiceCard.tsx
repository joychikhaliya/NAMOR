import {ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import type {HomeServiceTile} from '../data/namorData';

interface ServiceCardProps {
  tile: HomeServiceTile;
  onSelect: () => void;
}

const ACCENT_STYLES = {
  red: {
    glow: 'radial-gradient(circle at 85% 15%, rgba(177, 1, 0, 0.32), transparent 60%)',
    numColor: 'text-[#b10100]',
    ring: 'rgba(177, 1, 0, 0.28)',
  },
  blue: {
    glow: 'radial-gradient(circle at 85% 15%, rgba(0, 75, 168, 0.34), transparent 60%)',
    numColor: 'text-[#004ba8]',
    ring: 'rgba(0, 75, 168, 0.32)',
  },
  burgundy: {
    glow: 'radial-gradient(circle at 85% 15%, rgba(127, 1, 31, 0.38), transparent 60%)',
    numColor: 'text-[#b10100]',
    ring: 'rgba(127, 1, 31, 0.35)',
  },
  navy: {
    glow: 'radial-gradient(circle at 85% 15%, rgba(14, 46, 84, 0.55), transparent 65%)',
    numColor: 'text-[#004ba8]',
    ring: 'rgba(0, 75, 168, 0.3)',
  },
};

function ServicePattern({id, stroke}: {id: string; stroke: string}) {
  if (id === 'game-testing') {
    return (
      <svg viewBox="0 0 180 180" className="w-full h-full opacity-35" fill="none">
        <circle cx="90" cy="90" r="64" stroke={stroke} strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="90" cy="90" r="36" stroke={stroke} strokeWidth="1.2" />
        <path d="M90 12V168M12 90H168" stroke={stroke} strokeWidth="0.9" />
      </svg>
    );
  }
  if (id === 'marketing') {
    return (
      <svg viewBox="0 0 180 180" className="w-full h-full opacity-35" fill="none">
        <path d="M20 140L75 85L105 110L160 40" stroke={stroke} strokeWidth="1.5" />
        <circle cx="160" cy="40" r="5" fill={stroke} />
        <rect x="24" y="24" width="132" height="132" stroke={stroke} strokeWidth="0.8" strokeDasharray="3 5" />
      </svg>
    );
  }
  if (id === 'community') {
    return (
      <svg viewBox="0 0 180 180" className="w-full h-full opacity-35" fill="none">
        <circle cx="90" cy="52" r="18" stroke={stroke} strokeWidth="1.2" />
        <circle cx="48" cy="120" r="18" stroke={stroke} strokeWidth="1.2" />
        <circle cx="132" cy="120" r="18" stroke={stroke} strokeWidth="1.2" />
        <path d="M80 68L58 104M100 68L122 104M66 120H114" stroke={stroke} strokeWidth="1" />
      </svg>
    );
  }
  if (id === 'esports') {
    return (
      <svg viewBox="0 0 180 180" className="w-full h-full opacity-35" fill="none">
        <polygon points="90,22 152,58 152,122 90,158 28,122 28,58" stroke={stroke} strokeWidth="1.2" />
        <polygon points="90,46 130,69 130,111 90,134 50,111 50,69" stroke={stroke} strokeWidth="0.9" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 180" className="w-full h-full opacity-35" fill="none">
      <path d="M30 90C55 40 125 40 150 90C125 140 55 140 30 90Z" stroke={stroke} strokeWidth="1.2" />
      <circle cx="90" cy="90" r="16" stroke={stroke} strokeWidth="1.4" />
    </svg>
  );
}

export default function ServiceCard({tile, onSelect}: ServiceCardProps) {
  const style = ACCENT_STYLES[tile.accent];

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{y: -6}}
      transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
      className="group relative flex flex-col justify-between text-left rounded-2xl glass-panel border border-[#f5f5f5]/10 hover:border-[#b10100] p-7 sm:p-8 min-h-[300px] w-full overflow-hidden cursor-pointer transition-colors duration-200"
    >
      {/* Unique background visual layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-80 group-hover:opacity-100"
        style={{background: style.glow}}
      />
      <div
        aria-hidden="true"
        className="absolute -right-6 -bottom-6 w-44 h-44 pointer-events-none transition-transform duration-500 group-hover:scale-110"
      >
        <ServicePattern id={tile.id} stroke={style.ring} />
      </div>

      <div className="relative z-10 flex items-start justify-between gap-4">
        <span className={`font-display text-4xl sm:text-5xl font-extrabold tabular-nums ${style.numColor}`}>
          {tile.num}
        </span>
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#f5f5f5]/15 group-hover:border-[#b10100] group-hover:bg-[#b10100] text-[#f5f5f5] transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>

      <div className="relative z-10 mt-10">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f5f5f5] tracking-tight">
          {tile.title}
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#f5f5f5]/75 leading-relaxed">
          {tile.summary}
        </p>
      </div>
    </motion.button>
  );
}
