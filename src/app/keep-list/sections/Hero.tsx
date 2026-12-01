"use client";

import { trackEvent } from '~/lib/analytics';
import { money, receiptFor } from '../calculator';
import { DATA, DOORS, type Door, type StampKind } from '../data';
import { Eyebrow, GradientText, StampTag } from '../ui';

const FOCUS = 'focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-white!';

const CHECKS = ['No order-based upgrades', 'AI asks first by default', 'Your own Stripe and Google accounts'];

// Covered lines are struck through on the receipt: they are the apps you cancel.
const LINE_TONE: Record<StampKind, string> = {
  cov: 'text-[#6b6674] line-through',
  with: 'text-[#17131d]',
  keep: 'text-[#17131d]',
};

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#69f7d3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  );
}

export function Hero({ door, setDoor }: { door: Door; setDoor: (d: Door) => void }) {
  const receipt = receiptFor(door);
  const trackCta = (label: string) => () => trackEvent('cta_click', { label, position: 'hero' });

  return (
    <section
      id="top"
      className="scroll-mt-24 bg-[#0b0a10] pt-20 text-white [background-image:radial-gradient(55%_60%_at_80%_35%,rgba(139,38,202,0.30),rgba(139,38,202,0)_70%),linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pt-14 pb-[104px] md:pt-[88px]">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <Eyebrow>FOR ONLINE SELLERS AND SERVICE BUSINESSES</Eyebrow>
          <h1 className="text-[clamp(2.6rem,4.2vw,3.6rem)] leading-[0.92] font-semibold tracking-[-0.065em] text-balance">
            Cancel what we cover.
            <br />
            <GradientText>Keep what we don’t.</GradientText>
          </h1>
          <p className="max-w-[33em] text-xl leading-[1.55] text-[#c4c1cc]">
            OneApp does the core job of your listing, order, CRM, inbox, invoicing and task apps, and connects to the accounts you keep, like Stripe and Google. To grow sales, it reports on your search, Google Ads, leads and revenue, and its AI keeps proposing fixes for you to approve.
          </p>
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-3">
              <a
                href="#keep-list"
                onClick={trackCta('Get your Keep List')}
                className={`inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-white px-[26px] text-[17px] font-semibold text-[#0b0a10] hover:bg-[#ece9ef] ${FOCUS}`}
              >
                Get your Keep List
                <ArrowIcon />
              </a>
              <a
                href="#cover"
                onClick={trackCta('See what we cover')}
                className={`inline-flex min-h-[52px] items-center rounded-full border border-[#3a3245] px-[26px] text-[17px] font-semibold text-white hover:border-[#5d5866] hover:bg-white/[0.04] ${FOCUS}`}
              >
                See what we cover
              </a>
            </div>
            <p className="text-[15px] text-[#a9a6b2]">Run both until the numbers agree. Then cancel.</p>
          </div>
          <ul className="flex flex-wrap gap-x-[22px] gap-y-2.5 text-[15px] text-[#c4c1cc]">
            {CHECKS.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 max-w-[520px] flex-[1_1_420px] flex-col gap-4">
          {/* Below ~420px the two labels wrap onto two full-width rows, so the corners drop from a pill to 26px. */}
          <div role="group" aria-label="Show the list for" className="inline-flex flex-wrap gap-1 self-start rounded-[26px] border border-[#2c2536] bg-[#17131d] p-1 sm:rounded-full">
            {DOORS.map((key) => {
              const on = key === door;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setDoor(key)}
                  className={`min-h-11 flex-auto cursor-pointer rounded-full px-[18px] text-[15px] font-semibold focus-visible:outline-2! focus-visible:outline-offset-2! focus-visible:outline-white! ${on ? 'bg-white text-[#0b0a10]' : 'bg-transparent text-[#c9c6d0] hover:text-white'}`}
                >
                  {DATA[key].label}
                </button>
              );
            })}
          </div>

          <div className="rounded-[22px] bg-[#f7f5f9] px-5 pt-5 pb-[18px] font-mono leading-[normal] text-[#17131d] shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:px-[26px] sm:pt-[26px] sm:pb-[22px]">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <span className="text-[12px] font-bold tracking-[0.18em]">YOUR KEEP LIST</span>
              <span className="text-[12px] text-[#5d5866]">Monthly, list price</span>
            </div>
            <div aria-hidden="true" className="mt-4 mb-1.5 border-t-[1.5px] border-dashed border-[#c9c3d2]" />
            <ul>
              {receipt.lines.map((line) => (
                <li key={line.id} className="flex items-center gap-2.5 py-1.5 text-[14px]">
                  <span className={`min-w-0 flex-auto break-words ${LINE_TONE[line.st]}`}>{line.name}</span>
                  <StampTag st={line.st} />
                  <span className={`w-[76px] flex-none text-right ${LINE_TONE[line.st]}`}>{money(line.price)}</span>
                </li>
              ))}
            </ul>
            <div aria-hidden="true" className="mt-2.5 mb-3 border-t-[1.5px] border-dashed border-[#c9c3d2]" />
            <dl className="flex flex-col gap-1.5 text-[14px]">
              <div className="flex justify-between gap-3">
                <dt className="text-[#5d5866]">Before</dt>
                <dd>{money(receipt.before)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#5d5866]">{receipt.planLabel}</dt>
                <dd>{money(receipt.plan)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#5d5866]">Plus what you keep</dt>
                <dd>{money(receipt.kept)}</dd>
              </div>
              <div className="flex justify-between gap-3 pt-1 text-[16px] font-bold">
                <dt>After</dt>
                <dd>{money(receipt.after)}</dd>
              </div>
            </dl>
            <div aria-live="polite" aria-atomic="true" className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-[14px] bg-[#69f7d3] px-4 py-3 text-[#0b0a10]">
              <span className="text-[12px] font-bold tracking-[0.14em]">DIFFERENCE</span>
              <span className="text-[20px] font-bold">{money(receipt.saving)} less a month</span>
            </div>
          </div>

          <p className="text-[13px] leading-[1.5] text-[#a9a6b2]">
            Illustrative: {receipt.who} at vendors’ list prices, read 27 Nov 2026, monthly billing. Every covered line is a live feature. OneApp setup and hosting are quoted separately. If you pay for only one or two of these tools, OneApp can cost more, and your Keep List says so.
          </p>
        </div>
      </div>
    </section>
  );
}
