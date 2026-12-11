/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Check, MapPin, Settings } from 'lucide-react';
import { BareMinimumRules } from './components/BareMinimumRules';
import { EditDetailsModal } from './components/EditDetailsModal';
import { ExcuseDetector } from './components/ExcuseDetector';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RealityCheck } from './components/RealityCheck';
import { RsvpSection } from './components/RsvpSection';
import { readTripFromUrl, type TripDetails } from './utils/trip';

export default function App() {
  const [trip, setTrip] = useState<TripDetails>(() => readTripFromUrl());
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2200);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setTrip(readTripFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const scrollToRealityCheck = () => {
    const el = document.getElementById('reality-check');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 overflow-x-hidden">
      {/* Subtle architectural top ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-gradient-to-b from-zinc-900/50 via-[#09090B]/20 to-transparent"
      />

      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#27272A]/80 bg-[#09090B]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className="text-xs sm:text-sm font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            A FORMAL INTERVENTION
          </a>

          <nav
            aria-label="Sections"
            className="hidden md:flex items-center gap-6 text-sm text-zinc-400"
          >
            <a
              href="#reality-check"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Options
            </a>
            <a
              href="#excuse-detector"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Excuses
            </a>
            <a
              href="#ground-rules"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Rules
            </a>
            <a
              href="#rsvp"
              className="transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              RSVP
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => setIsEditOpen(true)}
              aria-label="Edit trip details"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-400 transition-colors hover:bg-[#18181B] hover:text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
            >
              <Settings className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="relative mx-auto max-w-5xl px-5 sm:px-8">
        {/* 1. The Opener (Deadpan Hero) */}
        <section className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center py-16 sm:py-24">
          <div className="max-w-3xl">
            {/* Requested top pill badge */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#27272A] bg-[#18181B] px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-zinc-200">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span className="truncate">
                {trip.loc} • {trip.date}
              </span>
            </div>

            <h1 className="mt-7 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-white text-balance">
              You are currently staring at a glowing rectangle.
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-400">
              Give me 30 seconds before you go back to watching a 40-minute YouTube video essay
              about a game you don&apos;t even play.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToRealityCheck}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3 text-sm sm:text-[15px] font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Alright, what do you want</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* 2. The Reality Check (2-Tab Toggle) */}
        <RealityCheck trip={trip} />

        {/* 3. The Excuse Detector */}
        <ExcuseDetector trip={trip} />

        {/* 4. The Bare Minimum Rules */}
        <BareMinimumRules trip={trip} />

        {/* 5. The RSVP */}
        <RsvpSection trip={trip} onNotify={showToast} />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#27272A]/80">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>A Formal Intervention · Sent because someone had to say it.</p>
          <button
            type="button"
            onClick={() => setIsEditOpen(true)}
            className="inline-flex min-h-[44px] items-center self-start sm:self-auto text-zinc-400 underline underline-offset-4 transition-colors hover:text-zinc-200"
          >
            Customize &amp; copy shareable link
          </button>
        </div>
      </footer>

      {/* Customizer Modal */}
      <EditDetailsModal
        isOpen={isEditOpen}
        trip={trip}
        onClose={() => setIsEditOpen(false)}
        onSave={setTrip}
        onNotify={showToast}
      />

      {/* Brief Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-[#27272A] bg-[#18181B] px-4 py-2.5 text-sm font-medium text-white shadow-2xl"
          >
            <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offline PWA Indicator */}
      <OfflineIndicator />
    </div>
  );
}
