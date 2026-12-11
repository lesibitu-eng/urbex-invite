import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, RotateCcw, ArrowRight } from 'lucide-react';
import { copyToClipboard, type TripDetails } from '../utils/trip';

interface RsvpSectionProps {
  trip: TripDetails;
  onNotify: (message: string) => void;
}

type RsvpStage = 'choice' | 'name-input' | 'locked-in' | 'indoor-enthusiast';

const NO_OFFSETS = [
  { x: 0, y: 0, scale: 1 },
  { x: 22, y: -8, scale: 0.92 },
  { x: -20, y: 6, scale: 0.84 },
];

export const RsvpSection: React.FC<RsvpSectionProps> = ({ trip, onNotify }) => {
  const [stage, setStage] = useState<RsvpStage>('choice');
  const [name, setName] = useState('');
  const [noClicks, setNoClicks] = useState(0);
  const [noPopup, setNoPopup] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<'yes' | 'no' | null>(null);

  const handleNoClick = () => {
    const nextCount = noClicks + 1;
    setNoClicks(nextCount);

    if (nextCount === 1) {
      setNoPopup('Seriously?');
    } else if (nextCount === 2) {
      setNoPopup(`Even with ${trip.rew}? Crazy.`);
    } else {
      setNoPopup(null);
      setStage('indoor-enthusiast');
    }
  };

  const handleConfirmName = (e: React.FormEvent) => {
    e.preventDefault();
    setStage('locked-in');
  };

  const handleCopyGroupChat = async (kind: 'yes' | 'no') => {
    const message =
      kind === 'yes'
        ? `Fine, I'm coming to ${trip.loc} (${trip.date}). The ${trip.rew} better be good.`
        : `I officially declined ${trip.loc} so I can stay inside and stare at my phone. Feel free to roast me.`;

    const ok = await copyToClipboard(message);
    if (ok) {
      setCopiedKey(kind);
      onNotify('Copied!');
      window.setTimeout(() => setCopiedKey(null), 2200);
    } else {
      onNotify('Could not access clipboard');
    }
  };

  const handleReset = () => {
    setStage('choice');
    setNoClicks(0);
    setNoPopup(null);
    setCopiedKey(null);
  };

  const displayName = name.trim() || 'Anonymous Skeptic';
  const offset = NO_OFFSETS[Math.min(noClicks, NO_OFFSETS.length - 1)];

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="scroll-mt-20 border-t border-[#27272A]/80 py-14 sm:py-20 pb-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs text-zinc-500 tabular-nums">04 / Final verdict</p>
        <h2
          id="rsvp-heading"
          className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance"
        >
          Make a decision before you forget.
        </h2>
        <p className="mt-2.5 text-sm sm:text-[15px] text-zinc-400">
          {trip.loc} · {trip.date} · {trip.dur}
        </p>
      </div>

      <div className="mt-8">
        <AnimatePresence mode="wait" initial={false}>
          {stage === 'choice' && (
            <motion.div
              key="choice"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#27272A] bg-[#18181B] p-6 sm:p-8"
            >
              <div className="min-h-[28px] mb-4 flex items-center">
                <AnimatePresence mode="wait">
                  {noPopup ? (
                    <motion.p
                      key={noPopup}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      role="status"
                      aria-live="polite"
                      className="text-sm font-medium text-[#FCA5A5]"
                    >
                      {noPopup}
                    </motion.p>
                  ) : (
                    <motion.p
                      key="prompt"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm text-zinc-400"
                    >
                      Your thumb is already hovering. Pick one.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    setNoPopup(null);
                    setStage('name-input');
                  }}
                  className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <span>Fine, I&apos;m in</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="relative flex flex-1 items-center justify-center overflow-hidden py-2 sm:py-0">
                  <motion.button
                    type="button"
                    onClick={handleNoClick}
                    animate={{
                      x: offset.x,
                      y: offset.y,
                      scale: offset.scale,
                    }}
                    transition={{ type: 'spring', stiffness: 460, damping: 28 }}
                    className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/10 px-6 py-3.5 text-sm sm:text-[15px] font-medium text-[#FCA5A5] transition-colors hover:border-[#EF4444]/60 hover:bg-[#EF4444]/15 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
                  >
                    No, I hate fun
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {stage === 'name-input' && (
            <motion.form
              key="name-input"
              onSubmit={handleConfirmName}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#10B981]/35 bg-[#18181B] p-6 sm:p-8"
            >
              <label htmlFor="attendee-name" className="block text-base font-semibold text-white">
                Good call. Drop your name so it&apos;s official.
              </label>
              <p className="mt-1 text-sm text-zinc-400">
                No backing out once it hits the group chat.
              </p>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <input
                  id="attendee-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoFocus
                  maxLength={50}
                  className="min-h-[48px] flex-1 rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-[15px] text-white placeholder:text-zinc-600 focus:border-[#10B981] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <span>Lock it in</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-300"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Go back</span>
              </button>
            </motion.form>
          )}

          {stage === 'locked-in' && (
            <motion.div
              key="locked-in"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#10B981]/40 bg-[#18181B] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#27272A] pb-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-emerald-400">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>CONFIRMED ATTENDANCE</span>
                  </div>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    LOCKED IN
                  </h3>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {trip.dur}
                </span>
              </div>

              <dl className="mt-5 grid gap-4 sm:grid-cols-3 text-sm">
                <div>
                  <dt className="text-xs text-zinc-500">Attendee</dt>
                  <dd className="mt-1 font-medium text-white">{displayName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Location</dt>
                  <dd className="mt-1 font-medium text-zinc-100">{trip.loc}</dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Date &amp; time</dt>
                  <dd className="mt-1 font-medium text-zinc-100">{trip.date}</dd>
                </div>
              </dl>

              <p className="mt-5 rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm text-zinc-300">
                &ldquo;Fine, I&apos;m coming to {trip.loc} ({trip.date}). The {trip.rew} better be
                good.&rdquo;
              </p>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleCopyGroupChat('yes')}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 active:scale-[0.98] whitespace-nowrap"
                >
                  {copiedKey === 'yes' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied for Group Chat</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy for Group Chat</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-[#27272A] px-4 py-3 text-xs font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200 whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </motion.div>
          )}

          {stage === 'indoor-enthusiast' && (
            <motion.div
              key="indoor-enthusiast"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#EF4444]/35 bg-[#18181B] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#27272A] pb-5">
                <div>
                  <p className="font-mono text-xs font-medium text-[#FCA5A5]">
                    FORMAL DECLINATION RECORD
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Official Indoor Enthusiast
                  </h3>
                </div>
                <span className="font-mono text-xs text-zinc-500">0% outdoor activity</span>
              </div>

              <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                Three taps to avoid {trip.dur} of daylight and {trip.rew}. Respect the commitment to
                staying horizontal.
              </p>

              <p className="mt-4 rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm text-zinc-300">
                &ldquo;I officially declined {trip.loc} so I can stay inside and stare at my phone.
                Feel free to roast me.&rdquo;
              </p>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleCopyGroupChat('no')}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/15 px-5 py-3 text-sm font-semibold text-[#FECACA] transition-colors hover:bg-[#EF4444]/25 active:scale-[0.98] whitespace-nowrap"
                >
                  {copiedKey === 'no' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Excuse Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Send excuse to group chat</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setNoClicks(0);
                    setNoPopup(null);
                    setStage('name-input');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#27272A] px-4 py-3 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white whitespace-nowrap"
                >
                  Fine, actually I&apos;m in
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
