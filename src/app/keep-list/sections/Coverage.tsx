"use client";

import { useId } from 'react';
import { DATA, DOORS, type Door } from '../data';
import { CoverageChip, Eyebrow, MaturityTag } from '../ui';

// The canvas column template: three columns on wide screens, stacking into rows as the card narrows.
const TABLE_GRID = 'grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-7 gap-y-2';

const WORKS_WITH = [
  'Amazon, eBay, Walmart',
  'Google Ads, Analytics, Search Console, Merchant Center',
  'Stripe, Authorize.net',
  'ShipStation, Veeqo, UPS, Amazon Buy Shipping',
  'Gmail, Google Calendar and Meet',
  'Zapier and n8n, for a few lead and booking events',
];

const subheading = 'text-[22px] leading-[1.2] font-semibold tracking-[-0.02em]';

export function Coverage({ door, setDoor }: { door: Door; setDoor: (d: Door) => void }) {
  const d = DATA[door];
  const titleId = useId();

  return (
    <section id="cover" className="scroll-mt-24 bg-[#f3f1f5] text-[#17131d]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[26px] px-6 pt-28 pb-14">
        <Eyebrow tone="light">PART 1 · PAY FOR FEWER APPS</Eyebrow>
        <h2
          id={titleId}
          className="max-w-[15em] text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.06em] text-balance"
        >
          What we cover. And what you keep.
        </h2>
        <p className="max-w-[38em] text-[19px] leading-[1.6] text-[#4d4856]">
          No software does every job well, so here is the list. Each covered line says what you would give up, and
          whether it’s live or in beta.
        </p>

        {/* Radius 26px = a full pill on one line; if the buttons wrap at phone width, each fills its row. */}
        <div role="group" aria-label="Show the list for" className="flex flex-wrap gap-1 self-start rounded-[26px] bg-[#e6e2ea] p-1">
          {DOORS.map((k) => {
            const on = k === door;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => setDoor(k)}
                className={`min-h-11 flex-auto cursor-pointer rounded-full px-[18px] text-[15px] font-semibold focus-visible:outline-2! focus-visible:outline-offset-2! focus-visible:outline-[#8b26ca]! ${
                  on ? 'bg-[#17131d] text-white' : 'text-[#3b3644] hover:text-[#17131d]'
                }`}
              >
                {DATA[k].label}
              </button>
            );
          })}
        </div>

        <div role="table" aria-labelledby={titleId} className="rounded-[28px] border border-[#e2dee7] bg-white px-[30px] pt-2.5 pb-3.5">
          <div role="row" className={`${TABLE_GRID} pt-[18px] pb-3.5 font-mono text-[11px] font-bold tracking-[0.16em] text-[#5d5866]`}>
            <div role="columnheader">THE JOB</div>
            <div role="columnheader">WHAT YOU PAY FOR TODAY</div>
            <div role="columnheader">ONEAPP</div>
          </div>
          {d.rows.map((r) => (
            <div key={r.job} role="row" className={`${TABLE_GRID} items-center border-t border-[#ece9ef] py-4`}>
              <div role="rowheader" className="text-[17px] leading-[1.35] font-semibold">
                {r.job}
              </div>
              <div role="cell" className="text-base leading-[1.4] text-[#4d4856]">
                {r.pay}
              </div>
              <div role="cell" className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <CoverageChip st={r.s} />
                <span className="text-[15px] leading-[1.4] text-[#4d4856]">{r.note}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-7 gap-y-2.5 text-sm leading-[1.5] text-[#4d4856]">
          <span>
            <strong className="text-[#17131d]">Covered:</strong> OneApp does the core job. The note says what you’d
            give up.
          </span>
          <span>
            <strong className="text-[#17131d]">Works with:</strong> keep the account. OneApp connects to it.
          </span>
          <span>
            <strong className="text-[#17131d]">Keep:</strong> OneApp doesn’t do it.
          </span>
        </div>

        <div className="flex flex-col gap-3.5">
          <h3 className={subheading}>Works with</h3>
          <ul className="flex flex-wrap gap-2.5">
            {WORKS_WITH.map((name) => (
              <li key={name} className="rounded-full border border-[#e2dee7] bg-white px-3.5 py-[7px] text-sm leading-[1.4]">
                {name}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3.5">
          <h3 className={subheading}>Work you stop retyping</h3>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-3.5">
            {d.retype.map((w) => (
              <li key={w.text} className="flex flex-col items-start gap-2.5 rounded-[22px] border border-[#e2dee7] bg-white px-6 py-5">
                <MaturityTag m={w.m} tone="light" />
                <span className="text-[17px] leading-[1.45] text-[#17131d]">{w.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
