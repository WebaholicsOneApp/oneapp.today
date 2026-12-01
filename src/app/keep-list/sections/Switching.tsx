import { Eyebrow } from '../ui';

// "How switching works": one job at a time, with the current tool still on.

const STEPS = [
  {
    title: 'Get your Keep List',
    text: 'List the apps you pay for and what each costs a month. We sort each one into Covered, Works with or Keep.',
  },
  { title: 'Move one job first', text: 'Pick the tool that costs or annoys you most. We set it up with you.' },
  { title: 'Run both side by side', text: 'Keep the old tool on until the numbers agree.' },
  { title: 'Cancel when they agree', text: 'Then the next one. Email and phone numbers move last.' },
];

const STAYS_YOURS = [
  'Payments land in your own Stripe account.',
  'Your Google Ads and Analytics accounts stay yours. OneApp connects to them.',
  'Your price is set by your plan, not your order count.',
];

export function Switching() {
  return (
    <section className="bg-[#f3f1f5] text-[#17131d]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[30px] px-6 pt-28 pb-16">
        <Eyebrow tone="light">HOW SWITCHING WORKS</Eyebrow>
        <h2 className="text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.06em] text-balance">
          Start with the app that hurts most.
        </h2>
        <p className="max-w-[36em] text-[19px] leading-[1.6] text-[#4d4856]">
          No switch in one go. One job at a time, with your current tool still on.
        </p>

        <div className="flex flex-wrap items-stretch gap-5">
          <ol
            role="list"
            className="grid min-w-0 flex-[1_1_640px] grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5"
          >
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-2 rounded-3xl border border-[#e2dee7] bg-white p-6">
                <span className="font-mono text-xs font-bold text-[#8b26ca]">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-xl leading-tight font-semibold">{step.title}</span>
                <span className="text-[15px] leading-[1.55] text-[#4d4856]">{step.text}</span>
              </li>
            ))}
          </ol>

          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4 rounded-[28px] bg-[#17131d] p-7 text-white">
            <span className="text-[22px] leading-tight font-semibold tracking-[-0.02em]">What stays yours</span>
            <ul role="list" className="flex flex-col gap-3.5 text-base leading-normal text-[#e4e2e8]">
              {STAYS_YOURS.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <svg
                    width={20}
                    height={20}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#69f7d3"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  >
                    <path d="M5 12.5l4.2 4.2L19 7" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
