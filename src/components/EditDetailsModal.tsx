import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Link2, RotateCcw, X } from 'lucide-react';
import {
  copyToClipboard,
  DEFAULT_TRIP,
  syncUrlWithTrip,
  type TripDetails,
} from '../utils/trip';

interface EditDetailsModalProps {
  isOpen: boolean;
  trip: TripDetails;
  onClose: () => void;
  onSave: (next: TripDetails) => void;
  onNotify: (message: string) => void;
}

export const EditDetailsModal: React.FC<EditDetailsModalProps> = ({
  isOpen,
  trip,
  onClose,
  onSave,
  onNotify,
}) => {
  const [draft, setDraft] = useState<TripDetails>(trip);
  const [justCopied, setJustCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(trip);
      setJustCopied(false);
    }
  }, [isOpen, trip]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const sanitizedDraft = (): TripDetails => ({
    loc: draft.loc.trim() || DEFAULT_TRIP.loc,
    date: draft.date.trim() || DEFAULT_TRIP.date,
    dur: draft.dur.trim() || DEFAULT_TRIP.dur,
    rew: draft.rew.trim() || DEFAULT_TRIP.rew,
  });

  const handleFieldChange = (field: keyof TripDetails, value: string) => {
    const next = { ...draft, [field]: value };
    setDraft(next);
  };

  const handleApplyAndClose = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizedDraft();
    onSave(cleaned);
    syncUrlWithTrip(cleaned);
    onClose();
  };

  const handleCopyCustomLink = async () => {
    const cleaned = sanitizedDraft();
    onSave(cleaned);
    const shareUrl = syncUrlWithTrip(cleaned);
    const ok = await copyToClipboard(shareUrl);
    if (ok) {
      setJustCopied(true);
      onNotify('Copied!');
      window.setTimeout(() => setJustCopied(false), 2000);
    } else {
      onNotify('URL updated — copy from address bar');
    }
  };

  const handleResetDefaults = () => {
    setDraft({ ...DEFAULT_TRIP });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal / Bottom Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md rounded-t-3xl sm:rounded-2xl border border-[#27272A] bg-[#18181B] shadow-2xl"
          >
            {/* Mobile grab bar */}
            <div className="pt-3 sm:hidden" aria-hidden="true">
              <div className="mx-auto h-1 w-10 rounded-full bg-zinc-700" />
            </div>

            <form onSubmit={handleApplyAndClose} className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 id="edit-modal-title" className="text-lg font-semibold text-white">
                    Customize trip details
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                    Tailor the intervention, then copy the link for the group chat.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close editor"
                  className="inline-flex min-h-[44px] min-w-[44px] -mr-2 -mt-2 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="field-loc" className="block text-xs font-medium text-zinc-300">
                    Location
                  </label>
                  <input
                    id="field-loc"
                    type="text"
                    value={draft.loc}
                    onChange={(e) => handleFieldChange('loc', e.target.value)}
                    placeholder={DEFAULT_TRIP.loc}
                    maxLength={120}
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="field-date" className="block text-xs font-medium text-zinc-300">
                    Date &amp; Time
                  </label>
                  <input
                    id="field-date"
                    type="text"
                    value={draft.date}
                    onChange={(e) => handleFieldChange('date', e.target.value)}
                    placeholder={DEFAULT_TRIP.date}
                    maxLength={120}
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="field-dur" className="block text-xs font-medium text-zinc-300">
                      Duration
                    </label>
                    <input
                      id="field-dur"
                      type="text"
                      value={draft.dur}
                      onChange={(e) => handleFieldChange('dur', e.target.value)}
                      placeholder={DEFAULT_TRIP.dur}
                      maxLength={80}
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="field-rew" className="block text-xs font-medium text-zinc-300">
                      Food / Drinks after
                    </label>
                    <input
                      id="field-rew"
                      type="text"
                      value={draft.rew}
                      onChange={(e) => handleFieldChange('rew', e.target.value)}
                      placeholder={DEFAULT_TRIP.rew}
                      maxLength={100}
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyCustomLink}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 active:scale-[0.98]"
                >
                  {justCopied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Custom Link</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset defaults</span>
                  </button>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white"
                  >
                    Save changes
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
