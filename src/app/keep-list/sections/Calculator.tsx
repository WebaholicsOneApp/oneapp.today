"use client";

import { useId, useRef, useState } from 'react';
import { trackEvent } from '~/lib/analytics';
import { calcFor, money, tickedAsText } from '../calculator';
import { DATA, PLAN_KEYS, PLAN_NAMES, type Door, type PlanKey } from '../data';

const CTA_LABEL = 'Get your Keep List with your real prices';

const listLabel = 'px-0.5 font-mono text-[11px] font-bold tracking-[0.16em] text-[#5d5866]';

/** "Check the math on your own bill." The parent remounts it per door (key={door}), which resets it. */
export function Calculator({ door, onUseTicked }: { door: Door; onUseTicked: (text: string) => void }) {
  const [off, setOff] = useState<Record<string, boolean>>({});
  const [plan, setPlan] = useState<PlanKey>('growth');
  const usedTracked = useRef(false);
  const coveredLabelId = useId();
  const keepLabelId = useId();

  const calc = calcFor(door, plan, off);
  const prices = DATA[door].prices;

  const markUsed = (planNow: PlanKey) => {
    if (usedTracked.current) return;
    usedTracked.current = true;
    trackEvent('calculator_used', { door, plan: planNow });
  };

  const toggleLine = (id: string) => {
    setOff((current) => ({ ...current, [id]: !current[id] }));
    markUsed(plan);
  };

  const pickPlan = (next: PlanKey) => {
    setPlan(next);
    markUsed(next);
  };

  // The link's own #keep-list jump does the scrolling once the list is handed over.
  const sendTicked = () => {
    trackEvent('cta_click', { label: CTA_LABEL, position: 'calculator' });
    onUseTicked(tickedAsText(door, off));
  };

  const verdict = {
    saves: {
      headline: `${money(calc.diff)} less a month`,
      body: 'On the tools you ticked, at list price, before setup and hosting.',
      tone: 'text-[#69f7d3]',
    },
    even: {
      headline: 'Same price on software alone.',
      body: 'Your Keep List shows the working.',
      tone: '',
    },
    costsMore: {
      headline: `We cost ${money(calc.diff)} more a month`,
      body: 'On software alone, OneApp would cost you more with this stack. If that’s all you’d cancel, keep what you have. Your Keep List runs the same math on your real prices.',
      tone: '',
    },
  }[calc.state];

  return (
    <section id="calculator" className="scroll-mt-24 bg-[#f3f1f5] text-[#17131d]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[26px] px-6 pt-10 pb-30">
        <h2 className="text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.02] font-semibold tracking-[-0.05em]">
          Check the math on your own bill.
        </h2>
        <p className="max-w-[38em] text-lg leading-[1.6] text-[#4d4856]">
          Untick anything you’d keep, then pick a plan. Illustrative: one vendor’s list price per tool for{' '}
          {calc.who}, read 27 Nov 2026. Your Keep List uses your real ones.
        </p>

        <div className="flex flex-wrap items-start gap-6">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-2.5">
            <div role="group" aria-labelledby={coveredLabelId} className="flex flex-col gap-2.5">
              <p id={coveredLabelId} className={`${listLabel} py-1`}>
                COVERED BY ONEAPP
              </p>
              {calc.coveredLines.map((line) => (
                <label
                  key={line.id}
                  className="flex min-h-14 cursor-pointer items-center gap-3.5 rounded-2xl border border-[#e2dee7] bg-white px-[18px] py-2"
                >
                  <input
                    type="checkbox"
                    checked={!off[line.id]}
                    onChange={() => toggleLine(line.id)}
                    className="m-0 size-5 shrink-0 cursor-pointer accent-[#8b26ca] focus-visible:outline-2! focus-visible:outline-offset-2! focus-visible:outline-[#8b26ca]!"
                  />
                  <span className="min-w-0 flex-auto text-base leading-snug">{line.name}</span>
                  <span className="flex-none font-mono text-[15px]">{money(line.price)}</span>
                </label>
              ))}
            </div>

            <p id={keepLabelId} className={`${listLabel} pt-3.5 pb-1`}>
              WHAT YOU KEEP (NOT COUNTED)
            </p>
            <ul aria-labelledby={keepLabelId} className="flex flex-col gap-2.5">
              {calc.keepLines.map((line) => (
                <li
                  key={line.id}
                  className="flex min-h-9 items-center gap-3.5 rounded-2xl border border-dashed border-[#cfc9d6] px-[18px] py-2"
                >
                  <span className="min-w-min flex-auto text-base leading-[1.3] text-[#4d4856]">{line.name}</span>
                  <span className="min-w-0 flex-initial text-right text-sm leading-[1.3] text-[#5d5866]">{line.why}</span>
                  <span className="flex-none font-mono text-[15px] text-[#4d4856]">{money(line.price)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5 rounded-[28px] bg-[#0b0a10] p-[30px] text-white">
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#a9a6b2]">YOUR ONEAPP PLAN</p>
            <div role="group" aria-label="Choose a plan" className="flex flex-wrap gap-2">
              {PLAN_KEYS.map((k) => {
                const on = k === plan;
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pickPlan(k)}
                    className={`min-h-11 cursor-pointer rounded-full border px-4 text-[15px] font-semibold focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-white! ${
                      on ? 'border-white bg-white text-[#0b0a10]' : 'border-[#3a3245] text-white hover:border-[#5d5866]'
                    }`}
                  >
                    {`${PLAN_NAMES[k]} $${prices[k]}`}
                  </button>
                );
              })}
            </div>

            <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-5">
              <dl className="flex flex-col gap-2.5 text-base">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#c4c1cc]">Tools you ticked</dt>
                  <dd className="font-mono">{money(calc.covered)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#c4c1cc]">{calc.planLabel}</dt>
                  <dd className="font-mono">{money(calc.planPrice)}</dd>
                </div>
              </dl>
              <div aria-hidden="true" className="border-t border-[#2a2433]" />
              <div className="flex flex-col gap-2.5">
                <p className={`text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] ${verdict.tone}`}>{verdict.headline}</p>
                <p className="text-base leading-[1.55] text-[#c4c1cc]">{verdict.body}</p>
              </div>
            </div>

            <p className="text-[13px] leading-[1.5] text-[#a9a6b2]">
              List prices read on vendors’ pricing pages on 27 Nov 2026, monthly billing, before discounts. Setup,
              hosting, texts and usage above your plan are quoted separately.
            </p>
            <a
              href="#keep-list"
              onClick={sendTicked}
              className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-white px-[22px] py-3 text-center text-base font-semibold text-[#0b0a10] hover:bg-[#ece9ef] focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-white!"
            >
              {CTA_LABEL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
