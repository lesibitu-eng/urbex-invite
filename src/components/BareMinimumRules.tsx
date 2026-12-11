import React from 'react';
import type { TripDetails } from '../utils/trip';

interface BareMinimumRulesProps {
  trip: TripDetails;
}

export const BareMinimumRules: React.FC<BareMinimumRulesProps> = ({ trip }) => {
  const rules = [
    {
      index: '01',
      text: 'Daytime only (not a horror movie)',
    },
    {
      index: '02',
      text: '1-person veto: if anyone says "I\'m out," we all leave immediately',
    },
    {
      index: '03',
      text: 'No breaking in, no breaking stuff',
    },
    {
      index: '04',
      text: `Guaranteed ${trip.rew}`,
    },
  ];

  return (
    <section
      id="ground-rules"
      aria-labelledby="rules-heading"
      className="scroll-mt-20 border-t border-[#27272A]/80 py-14 sm:py-20"
    >
      <div className="rounded-2xl border border-[#27272A] bg-[#18181B] p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between border-b border-[#27272A] pb-5">
          <div>
            <p className="font-mono text-xs text-zinc-500 tabular-nums">03 / Ground rules</p>
            <h2
              id="rules-heading"
              className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight text-white"
            >
              So you don&apos;t panic:
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500">
            Non-negotiable baseline.
          </p>
        </div>

        <ol className="mt-2 divide-y divide-[#27272A]/70 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
          {rules.map((rule) => (
            <li
              key={rule.index}
              className="flex items-baseline gap-4 py-4 sm:border-b sm:border-[#27272A]/70 sm:[&:nth-last-child(-n+2)]:border-b-0"
            >
              <span className="font-mono text-xs font-medium text-emerald-400 tabular-nums shrink-0">
                {rule.index}
              </span>
              <span className="text-[15px] leading-snug text-zinc-200">{rule.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
