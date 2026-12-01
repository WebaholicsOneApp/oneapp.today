import { Eyebrow } from '../ui';

// "Built by operators": the team's own store and agency run on OneApp.

const OPERATIONS = [
  {
    label: 'THE STORE',
    text: 'Sells on Amazon, eBay, Walmart, its own site and Google Shopping, from its own warehouse and straight from suppliers.',
  },
  { label: 'THE AGENCY', text: 'Runs its clients’ websites, search and Google Ads reporting from OneApp.' },
];

const FIGURES = [
  { value: '3,043,335', text: 'products in one night’s Google Shopping feed' },
  { value: '743,972', text: 'price and limit changes in one week, 91% from pricing rules the team set' },
  { value: '19', text: 'Google Analytics properties copied in every night' },
  { value: '8', text: 'Google Ads accounts kept in sync' },
];

export function Proof() {
  return (
    <section id="proof" className="scroll-mt-24 border-t border-[#1f1a27] bg-[#121019] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[34px] px-6 py-28">
        <Eyebrow>BUILT BY OPERATORS</Eyebrow>
        <h2 className="text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.06em] text-balance">
          You run a business. We run two on OneApp.
        </h2>
        <p className="max-w-[38em] text-[19px] leading-[1.6] text-[#c4c1cc]">
          OneApp is built by the team behind D Zone, a powersports and auto parts store, and Webaholics, a marketing agency.
          Both run on OneApp every day, so when something is slow or wrong, we feel it first.
        </p>

        <div className="flex flex-wrap gap-4">
          {OPERATIONS.map((operation) => (
            <div
              key={operation.label}
              className="flex min-w-0 flex-[1_1_340px] flex-col gap-2.5 rounded-[28px] border border-[#2a2433] bg-[#17131d] p-7"
            >
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#69f7d3]">{operation.label}</span>
              <span className="text-lg leading-normal text-[#e4e2e8]">{operation.text}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
          {FIGURES.map((figure) => (
            <div key={figure.value} className="flex flex-col gap-2 border-t border-[#3a3245] pt-5">
              <span className="text-[44px] leading-none font-semibold tracking-[-0.04em]">{figure.value}</span>
              <span className="text-[15px] leading-normal text-[#c4c1cc]">{figure.text}</span>
            </div>
          ))}
        </div>

        <p className="text-[13px] leading-normal text-[#a9a6b2]">
          Figures from the team’s own store and agency, October to November 2026. They describe our own use, not a customer
          result.
        </p>
      </div>
    </section>
  );
}
