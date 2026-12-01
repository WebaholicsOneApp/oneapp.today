"use client";

import { trackEvent } from '~/lib/analytics';
import { DATA, PLAN_KEYS, PLAN_NAMES, type PlanKey } from '../data';
import { Eyebrow, MaturityTag } from '../ui';

// Prices come from data.ts so these cards always agree with the calculator:
// the base price is the service door's plan price, and "with the ecommerce toolkit" is the seller door's.
const BASE = DATA.service.prices;
const ECOMMERCE = DATA.seller.prices;

const FEATURES: Record<PlanKey, string[]> = {
  starter: ['5,000 contacts', '1,000 synced products (ecommerce)', '1,000 AI usage units a month', '100 AI voice minutes a month', '1 website slot', 'Email support'],
  growth: ['25,000 contacts', '5,000 synced products (ecommerce)', '3,000 AI usage units a month', '300 AI voice minutes a month', '3 website slots', 'Priority support'],
  scale: ['100,000 contacts', '20,000 synced products (ecommerce)', '10,000 AI usage units a month', '750 AI voice minutes a month', '10 website slots', 'Priority support'],
};

const INCLUDED = ['Customer CRM', 'Unified inbox', 'Tasks and teamwork', 'Invoices and payments', 'Reports and insights', 'AI assistant', 'Business knowledge'];

const AGENCY_CTA = 'Talk to us about agency accounts';

function PlanCard({ plan }: { plan: PlanKey }) {
  const featured = plan === 'growth';
  const muted = featured ? 'text-[#c4c1cc]' : 'text-[#4d4856]';

  return (
    <div className={`flex flex-col gap-4 rounded-[28px] p-[30px] ${featured ? 'bg-[#17131d] text-white' : 'border border-[#e2dee7] bg-white'}`}>
      <div className="flex items-center justify-between gap-2.5">
        <h3 className="text-[22px] leading-[normal] font-semibold">{PLAN_NAMES[plan]}</h3>
        {featured && (
          <span className="rounded-full bg-[#69f7d3] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#0b0a10]">ROOM TO GROW</span>
        )}
      </div>
      <p className="flex items-baseline gap-2">
        <span className="text-[52px] leading-none font-semibold tracking-[-0.05em]">${BASE[plan]}</span>
        <span className={`text-[15px] ${muted}`}>a month</span>
      </p>
      <p className={`text-[15px] ${muted}`}>${ECOMMERCE[plan]} with the ecommerce toolkit</p>
      <ul
        className={`flex flex-col gap-[9px] border-t pt-4 text-[15px] leading-[1.4] ${
          featured ? 'border-[#2a2433] text-[#e4e2e8]' : 'border-[#ece9ef] text-[#2e2936]'
        }`}
      >
        {FEATURES[plan].map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </div>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-[#f3f1f5] text-[#17131d]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[30px] px-6 pt-14 pb-28">
        <Eyebrow tone="light">PRICING</Eyebrow>
        <h2 className="max-w-[15em] text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.06em]">
          Plans from ${BASE.starter} a month. Your orders never raise it.
        </h2>
        <p className="max-w-[38em] text-[19px] leading-[1.6] text-[#4d4856]">
          No order-based upgrades and no automatic overage billing: contacts, active synced products and AI usage set your plan. Setup and hosting are quoted separately, before you start.
        </p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
          {PLAN_KEYS.map((plan) => (
            <PlanCard key={plan} plan={plan} />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="mr-1.5 text-[15px] font-semibold">Every plan includes</span>
          {INCLUDED.map((item) => (
            <span key={item} className="rounded-full border border-[#e2dee7] bg-white px-3.5 py-[7px] text-sm">
              {item}
            </span>
          ))}
        </div>

        <p className="max-w-[60em] text-sm leading-[1.55] text-[#4d4856]">
          Monthly software subscription in USD. Custom App plans are $299, $399 or $599 a month, plus a separately scoped build. Setup, hosting, texts, and usage above your allowance are separate and agreed before they’re switched on.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-[#0b0a10] p-8 text-white">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-[26px] leading-[normal] font-semibold tracking-[-0.03em]">Run an agency?</h3>
              <MaturityTag m="beta" />
            </div>
            <p className="text-[17px] leading-[1.55] text-[#c4c1cc]">
              Run your clients on OneApp too: client tasks and hours, invoicing, websites, search and Google Ads reporting in one workspace. In beta, and so far it runs one agency’s clients: ours. Your team sees the client pages; client logins can’t open them yet.
            </p>
          </div>
          <a
            href="#demo"
            onClick={() => trackEvent('cta_click', { label: AGENCY_CTA, position: 'pricing' })}
            className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-white px-[22px] py-3 text-center text-base leading-tight font-semibold text-[#0b0a10] hover:bg-[#ece9ef] focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-white!"
          >
            {AGENCY_CTA}
          </a>
        </div>
      </div>
    </section>
  );
}
