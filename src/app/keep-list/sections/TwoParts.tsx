"use client";

import { trackEvent } from '~/lib/analytics';
import { Eyebrow } from '../ui';

const PARTS = [
  {
    href: '#cover',
    part: 'PART 1',
    title: 'Pay for fewer apps.',
    text: 'OneApp does the core job of several apps you pay for, minus the retyping between them. Run both until the numbers agree, then cancel.',
    cta: 'See what we cover',
  },
  {
    href: '#ai',
    part: 'PART 2',
    title: 'Grow sales with fixes you approve.',
    text: 'It reports on your search rankings, Google Ads, leads and revenue, and brings you specific fixes with the numbers behind them.',
    cta: 'See the AI at work',
  },
];

export function TwoParts() {
  return (
    <section className="bg-[#0b0a10] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-12 px-6 pt-12 pb-[120px]">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-[22px]">
          <Eyebrow>TWO PARTS, ONE MOVE</Eyebrow>
          <h2 className="text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.06em] text-balance">
            Pay for fewer apps. Grow sales with fixes you approve.
          </h2>
          <p className="max-w-[34em] text-[19px] leading-[1.6] text-[#c4c1cc]">
            When your listings, orders, leads and invoices run in OneApp, their numbers live there too, next to your Google Ads, Analytics and Search Console.
          </p>
          <p className="max-w-[34em] text-[19px] leading-[1.6] text-[#c4c1cc]">
            That’s what OneApp works from. It flags keywords that spend without selling, pages on sites OneApp hosts that are losing clicks and customers still waiting for a reply, and its AI proposes the fix.
          </p>
        </div>

        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
          {PARTS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => trackEvent('cta_click', { label: item.cta, position: 'two_parts' })}
              className="group flex flex-col gap-3 rounded-[28px] border border-[#241e2d] bg-[#15121b] p-[30px] text-white hover:border-[#3a3245] focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-white!"
            >
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#69f7d3]">{item.part}</span>
              <span className="text-[28px] leading-[1.1] font-semibold tracking-[-0.03em]">{item.title}</span>
              <span className="text-base leading-[1.55] text-[#c4c1cc]">{item.text}</span>
              <span className="text-[15px] font-semibold text-[#ce7bff] group-hover:text-[#e6c2ff]">{item.cta}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
