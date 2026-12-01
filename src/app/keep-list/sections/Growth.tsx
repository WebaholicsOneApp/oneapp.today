"use client";

import { trackEvent } from '~/lib/analytics';
import type { Maturity } from '../data';
import { Eyebrow, MaturityTag } from '../ui';

// Part 2 of the Keep List page: what the AI reads, finds and proposes, and who approves it.

const STEPS = [
  { title: 'Reads', text: 'Orders and margins, Google Ads, Search Console, Analytics, leads and messages.' },
  { title: 'Finds', text: 'Wasted keywords, pages losing clicks, customers left waiting.' },
  { title: 'Proposes', text: 'One specific fix, with the numbers behind it.' },
  { title: 'You approve', text: 'Google Ads changes always wait for a person. Site changes arrive as a draft.' },
  { title: 'Measures', text: 'A 28-day before and after on search fixes. A change log and Undo on ad changes.' },
];

const FEATURES: { title: string; m: Maturity; text: string }[] = [
  {
    title: 'Search (SEO)',
    m: 'beta',
    text: 'Finds pages that rank but don’t get clicked, writes better titles and descriptions for your approval, and tracks each change for 28 days. On sites OneApp hosts.',
  },
  {
    title: 'Google Ads',
    m: 'beta',
    text: 'Flags wasted keywords and campaigns held back by budget, with the estimated saving. You approve, OneApp applies it, and any change can be undone.',
  },
  {
    title: 'Listings',
    m: 'live',
    text: 'AI writes product titles and descriptions when you ask. Nothing is rewritten on its own, and you review it before it goes out.',
  },
  {
    title: 'Trends',
    m: 'beta',
    text: 'Which products sell more or less than usual, and why: listing ended, out of stock, buy box lost or price changed.',
  },
  {
    title: 'Reports',
    m: 'live',
    text: 'Revenue, profit and orders by channel, or pipeline and invoices, next to your Google Analytics traffic and ad results. Profit per product after fees shows what loses money, as far as your cost data is right.',
  },
  {
    title: 'Pulse',
    m: 'beta',
    text: 'A home page with a card for each part of the business and what needs attention, plus the last 7 days against the 7 before.',
  },
  {
    title: 'Customer replies',
    m: 'beta',
    text: 'Drafts each reply from the real order, tracking and return. You approve or edit it, or, once you switch it on, let it send the kinds of reply you choose.',
  },
  {
    title: 'Your website or store',
    m: 'beta',
    text: 'Describe a change in plain words. AI edits a draft, you preview it, and you decide when it goes live. On sites and store front-ends OneApp sets up and hosts. Hosting is separate.',
  },
];

// Illustrative data only, labelled as such on the card.
const KEYWORDS = [
  { term: '"cheap brake pads"', spend: '$186 · 0 orders' },
  { term: '"parts near me"', spend: '$142 · 0 orders' },
  { term: '"free shipping parts"', spend: '$84 · 0 orders' },
];

const LEVELS = [
  { title: 'Report', text: 'It tells you what changed and why it matters.' },
  { title: 'Suggest', text: 'It proposes a fix. You decide.' },
  { title: 'Act with approval', text: 'It prepares the change. Your yes sends it.' },
  { title: 'Act within limits', text: 'Only jobs you switch on, like search title fixes, capped at 10 changes a site a day.' },
];

const CARD = 'flex flex-col gap-2.5 rounded-3xl border border-[#241e2d] bg-[#15121b] p-6';
const ROW = 'flex justify-between gap-3 border-t border-[#e2dee7] py-2.5';

export function Growth() {
  return (
    <section
      id="ai"
      className="scroll-mt-24 bg-[#0b0a10] text-white [background-image:radial-gradient(45%_35%_at_12%_8%,rgba(139,38,202,0.24),rgba(139,38,202,0)_70%)]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-[120px]">
        <div className="flex flex-col gap-[22px]">
          <Eyebrow>PART 2 · GROW SALES</Eyebrow>
          <h2 className="max-w-[15em] text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.06em] text-balance">
            Grow sales with fixes you approve.
          </h2>
          <p className="max-w-[38em] text-[19px] leading-[1.6] text-[#c4c1cc]">
            OneApp reports on your search rankings, Google Ads, leads and revenue in one place. It flags what is wasted or
            slipping, and its AI brings you a specific fix with the numbers behind it. You decide.
          </p>
        </div>

        <ol role="list" className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-3.5">
          {STEPS.map((step, i) => (
            <li key={step.title} className={CARD}>
              <span className="font-mono text-xs font-bold text-[#ce7bff]">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[22px] leading-tight font-semibold tracking-[-0.02em]">{step.title}</span>
              <span className="text-[15px] leading-normal text-[#c4c1cc]">{step.text}</span>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-start gap-5">
          <div className="grid min-w-0 flex-[1_1_640px] grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-3.5">
            {FEATURES.map((feature) => (
              <div key={feature.title} className={CARD}>
                <div className="flex items-center justify-between gap-2.5">
                  <span className="text-[19px] leading-tight font-semibold">{feature.title}</span>
                  <MaturityTag m={feature.m} />
                </div>
                <p className="text-[15px] leading-[1.55] text-[#c4c1cc]">{feature.text}</p>
              </div>
            ))}
          </div>

          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4 rounded-[28px] bg-[#f7f5f9] p-[26px] text-[#17131d] shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#8b26ca]">ASKS FIRST · GOOGLE ADS</span>
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#5d5866]">ILLUSTRATIVE DATA</span>
            </div>
            <p className="text-2xl leading-[1.15] font-semibold tracking-[-0.03em]">Pause 3 keywords that spent with no orders</p>
            <div className="flex flex-col text-[15px] leading-tight">
              {KEYWORDS.map((keyword) => (
                <div key={keyword.term} className={ROW}>
                  <span>{keyword.term}</span>
                  <span className="shrink-0 font-mono whitespace-nowrap">{keyword.spend}</span>
                </div>
              ))}
              <div className={`${ROW} font-bold`}>
                <span>Last 30 days</span>
                <span className="font-mono">$412</span>
              </div>
            </div>
            {/* Illustration only: these look like buttons but do nothing. */}
            <div className="flex flex-wrap gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex min-h-[46px] items-center rounded-full bg-[#17131d] px-6 text-base font-semibold text-white"
              >
                Approve
              </span>
              <span
                aria-hidden="true"
                className="inline-flex min-h-[46px] items-center rounded-full border border-[#cfc9d6] bg-white px-6 text-base font-semibold text-[#17131d]"
              >
                Dismiss
              </span>
            </div>
            <p className="text-sm leading-normal text-[#4d4856]">Once applied, the change can be undone from the change log.</p>
          </div>
        </div>

        <div className="flex flex-col gap-[18px] pt-3">
          <h3 className="text-[clamp(1.7rem,2.8vw,2.4rem)] leading-[1.05] font-semibold tracking-[-0.04em]">
            You decide how much it does alone.{' '}
            {/* Wrapper keeps the tag at its own height instead of the heading's tight line-height. */}
            <span className="inline-flex align-middle leading-normal">
              <MaturityTag m="beta" />
            </span>
          </h3>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3.5">
            {LEVELS.map((level) => (
              <div key={level.title} className="flex flex-col gap-2 rounded-[22px] border border-[#2a2433] p-[22px]">
                <span className="text-lg leading-tight font-semibold">{level.title}</span>
                <span className="text-[15px] leading-normal text-[#c4c1cc]">{level.text}</span>
              </div>
            ))}
          </div>
          <p className="text-[15px] leading-[1.55] text-[#a9a6b2]">
            It asks first by default. Google Ads changes always need a person. The top level, where an AI teammate acts
            alone, is set with the OneApp team, never by default. Every AI teammate has a spending cap, and what it does is
            logged.
          </p>
          <a
            href="#demo"
            onClick={() => trackEvent('cta_click', { label: 'Request a demo', position: 'ai' })}
            className="inline-flex min-h-[50px] items-center self-start rounded-full bg-white px-[22px] text-base font-semibold text-[#0b0a10] hover:bg-[#ece9ef] focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-white!"
          >
            Request a demo
          </a>
        </div>
      </div>
    </section>
  );
}
