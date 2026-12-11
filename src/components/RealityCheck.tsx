import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import type { TripDetails } from '../utils/trip';

interface RealityCheckProps {
  trip: TripDetails;
}

type OptionTab = 'home' | 'outside';

export const RealityCheck: React.FC<RealityCheckProps> = ({ trip }) => {
  const [activeTab, setActiveTab] = useState<OptionTab>('home');

  const homeItems = [
    'Scroll Reels until your thumb hurts',
    'Say "I\'m bored" in the group chat',
    'Rewatch the same show for the 4th time',
    'Zero new memories by Monday',
  ];

  const outsideItems = [
    'Walk through a massive abandoned building frozen in time',
    'Actually get fire photos/videos',
    'Feel something other than screen glare',
    `Get ${trip.rew} immediately after`,
  ];

  const items = activeTab === 'home' ? homeItems : outsideItems;

  return (
    <section
      id="reality-check"
      aria-labelledby="reality-check-heading"
      className="scroll-mt-20 border-t border-[#27272A]/80 py-14 sm:py-20"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-zinc-500 tabular-nums">01 / Reality check</p>
          <h2
            id="reality-check-heading"
            className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance"
          >
            Compare your options
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-400">
            Be honest about what you are actually going to do if you stay on the couch.
          </p>
        </div>

        <div className="lg:col-span-7">
          {/* Segmented 2-Tab Toggle */}
          <div
            role="tablist"
            aria-label="Weekend options"
            className="grid grid-cols-2 gap-1 rounded-xl border border-[#27272A] bg-[#18181B] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'home'}
              aria-controls="panel-options"
              onClick={() => setActiveTab('home')}
              className={`min-h-[44px] rounded-lg px-3 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 ${
                activeTab === 'home'
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Stay home (Your default)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'outside'}
              aria-controls="panel-options"
              onClick={() => setActiveTab('outside')}
              className={`min-h-[44px] rounded-lg px-3 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                activeTab === 'outside'
                  ? 'bg-[#10B981]/15 text-emerald-300 ring-1 ring-inset ring-[#10B981]/35'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Come outside ({trip.dur})
            </button>
          </div>

          {/* Comparison Card */}
          <div
            id="panel-options"
            role="tabpanel"
            className={`mt-3 overflow-hidden rounded-2xl border bg-[#18181B] transition-colors duration-200 ${
              activeTab === 'outside' ? 'border-[#10B981]/30' : 'border-[#27272A]'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#27272A] pb-4">
                  <span className="text-sm font-medium text-white">
                    {activeTab === 'home'
                      ? 'Stay home (Your default)'
                      : `Come outside (${trip.dur})`}
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      activeTab === 'outside' ? 'text-emerald-400' : 'text-zinc-500'
                    }`}
                  >
                    {activeTab === 'home' ? '0 memories' : trip.dur}
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-[#27272A]/70">
                  {items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 py-3.5 first:pt-1 last:pb-1 text-[15px] leading-snug"
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                          activeTab === 'outside'
                            ? 'bg-[#10B981]/15 text-emerald-400'
                            : 'bg-zinc-800/90 text-zinc-500'
                        }`}
                        aria-hidden="true"
                      >
                        {activeTab === 'outside' ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Minus className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <span className={activeTab === 'outside' ? 'text-zinc-100' : 'text-zinc-400'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {activeTab === 'home' && (
                  <div className="mt-5 border-t border-[#27272A] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('outside')}
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                    >
                      <span>See the alternative ({trip.dur})</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
