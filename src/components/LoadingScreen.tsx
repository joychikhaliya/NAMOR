import {motion} from 'motion/react';
import {useEffect, useState} from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({onComplete}: LoadingScreenProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const holdMs = prefersReduced ? 300 : 1250;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, holdMs);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, holdMs + 380);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{opacity: 1}}
      animate={{opacity: exiting ? 0 : 1}}
      transition={{duration: 0.38, ease: [0.16, 1, 0.3, 1]}}
      onClick={() => {
        setExiting(true);
        window.setTimeout(onComplete, 220);
      }}
      role="status"
      aria-label="Loading Namor Global"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1a1a1a] overflow-hidden cursor-pointer select-none px-6"
    >
      {/* Subtle red and navy atmospheric glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(127, 1, 31, 0.24) 0%, rgba(14, 46, 84, 0.14) 38%, rgba(26, 26, 26, 1) 72%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-md">
        {/* Unified official Namor Global logo lockup (never split or scattered) */}
        <motion.div
          initial={{opacity: 0, scale: 0.94}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="mb-8 flex items-center justify-center"
        >
          <img
            src="/assets/extracted/namor-logo.png"
            alt="Namor Global"
            className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
          />
        </motion.div>

        {/* Thin red loading indicator */}
        <div className="w-52 sm:w-64 h-[2px] bg-[#f5f5f5]/15 overflow-hidden mb-5">
          <motion.div
            initial={{scaleX: 0}}
            animate={{scaleX: 1}}
            transition={{duration: 1.1, ease: [0.22, 1, 0.36, 1]}}
            className="h-full w-full bg-[#b10100] origin-left"
          />
        </div>

        <motion.p
          initial={{opacity: 0}}
          animate={{opacity: 0.92}}
          transition={{delay: 0.25, duration: 0.45}}
          className="font-stylised text-xs sm:text-sm font-bold text-[#f5ebd0] uppercase tracking-[0.22em]"
        >
          HEREFOREDOMINATION.
        </motion.p>
      </div>
    </motion.div>
  );
}
