import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type { TripDetails } from '../utils/trip';

interface ExcuseDetectorProps {
  trip: TripDetails;
}

interface ExcuseItem {
  id: string;
  excuse: string;
  reply: string;
}

export const ExcuseDetector: React.FC<ExcuseDetectorProps> = ({ trip }) => {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const excuses: ExcuseItem[] = [
    {
      id: 'arrested',
      excuse: '"We\'re gonna get arrested."',
      reply:
        "Relax, we're not robbing the Pentagon. Broad daylight, open entry, zero vandalism. We walk in, look around, take pics, and leave. You are not going to prison.",
    },
    {
      id: 'haunted',
      excuse: '"What if it\'s sketchy / haunted?"',
      reply:
        "Ghosts aren't real, and the spot is already checked. Solid floors, no dumb parkour. If you get weird vibes for even one second, we leave immediately. Zero ego.",
    },
    {
      id: 'busy',
      excuse: '"I\'m busy / tired."',
      reply: `You have 7 hours of daily screen time. You are not busy, you are horizontal. It's literally ${trip.dur} and we're getting ${trip.rew} right after.`,
    },
    {
      id: 'point',
      excuse: '"I just don\'t see the point."',
      reply:
        "Because 'we explored an abandoned spot' is an actual story. 'I laid in bed for 6 hours' is a cry for help.",
    },
  ];

  const toggleExcuse = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="excuse-detector"
      aria-labelledby="excuse-detector-heading"
      className="scroll-mt-20 border-t border-[#27272A]/80 py-14 sm:py-20"
    >
      <div className="max-w-xl">
        <p className="font-mono text-xs text-zinc-500 tabular-nums">02 / Pre-emptive rebuttal</p>
        <h2
          id="excuse-detector-heading"
          className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance"
        >
          Tap the excuse you&apos;re currently typing
        </h2>
        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-400">
          We already know what the typing bubble in the group chat says.
        </p>
      </div>

      <div className="mt-7 grid gap-3 md:grid-cols-2 md:items-start">
        {excuses.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div
              key={item.id}
              className={`overflow-hidden rounded-2xl border bg-[#18181B] transition-colors duration-200 ${
                isOpen ? 'border-zinc-600/80' : 'border-[#27272A] hover:border-zinc-700'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleExcuse(item.id)}
                aria-expanded={isOpen}
                aria-controls={`excuse-reply-${item.id}`}
                className="flex w-full min-h-[60px] items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-500"
              >
                <span className="text-[15px] sm:text-base font-medium text-zinc-100">
                  {item.excuse}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-white' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`excuse-reply-${item.id}`}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="border-t border-[#27272A] px-5 py-4"
                  >
                    <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-300">
                      {item.reply}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
