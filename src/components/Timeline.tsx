import {motion} from 'motion/react';
import {useState} from 'react';
import {APPROACH_STAGES} from '../data/namorData';

export default function Timeline() {
  const [activeStage, setActiveStage] = useState(0);
  const progressRatio = (activeStage + 1) / APPROACH_STAGES.length;

  return (
    <div className="relative">
      {/* Interactive Stage Progress Header */}
      <div className="mb-10">
        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#f5f5f5]/55 mb-3">
          <span>Proposed Methodology Flow</span>
          <span className="tabular-nums text-[#f5ebd0]">
            Stage 0{activeStage + 1} / 0{APPROACH_STAGES.length}
          </span>
        </div>
        <div className="h-[2px] w-full bg-[#f5f5f5]/12 overflow-hidden">
          <motion.div
            animate={{scaleX: progressRatio}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className="h-full w-full bg-[#b10100] origin-left"
          />
        </div>
      </div>

      {/* Interconnected 5-Stage Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {APPROACH_STAGES.map((stage, idx) => {
          const isActive = idx === activeStage;
          return (
            <motion.button
              key={stage.num}
              type="button"
              onClick={() => setActiveStage(idx)}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
              className={`text-left rounded-2xl p-6 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[250px] border ${
                isActive
                  ? 'glass-panel-red border-[#b10100]'
                  : 'glass-panel border-[#f5f5f5]/10 hover:border-[#f5f5f5]/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`font-display text-3xl font-extrabold tabular-nums transition-colors ${
                      isActive ? 'text-[#b10100]' : 'text-[#f5f5f5]/35'
                    }`}
                  >
                    {stage.num}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-[#f5ebd0]/70">
                    {stage.focusTag}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#f5f5f5] tracking-tight">
                  {stage.title}
                </h3>

                <p className="mt-3 text-sm text-[#f5f5f5]/78 leading-relaxed">
                  {stage.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#f5f5f5]/10 flex items-center justify-between text-xs">
                <span className={isActive ? 'text-[#f5ebd0]' : 'text-[#f5f5f5]/45'}>
                  {isActive ? 'Active Stage' : 'Select Stage'}
                </span>
                <span
                  className={`h-1.5 w-6 transition-colors ${
                    isActive ? 'bg-[#b10100]' : 'bg-[#f5f5f5]/15'
                  }`}
                />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
