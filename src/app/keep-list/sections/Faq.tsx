type Question = { q: string; a: string[] };

const QUESTIONS: Question[] = [
  {
    q: 'Isn’t this a jack of all trades, master of none?',
    a: [
      'Fair, so OneApp claims less: the core job of the tools it covers, not every feature of a specialist tool, and your list says what you’d give up. Your accounting, payroll, newsletters and non-Google ads stay where they are.',
    ],
  },
  {
    q: 'Will the AI change things without asking?',
    a: [
      'It asks first by default. Google Ads changes always wait for a person, and site changes from chat arrive as a draft you publish. A few jobs run alone only once you switch them on: search title fixes (at most 10 a site a day, never the homepage), replies to the kinds of message you choose (off until you turn it on, with a shadow mode first) and the AI phone agent on the calls it answers. Your own pricing rules keep running on the schedule you set.',
    ],
  },
  {
    q: 'If I still keep some tools, where’s the saving?',
    a: [
      'Only on the lines we cover, and your Keep List shows the arithmetic. If you pay for just one or two of the tools we cover, we can cost more, and the list will say so before you decide.',
    ],
  },
  {
    q: 'How long does it take to switch?',
    a: ['We move one job at a time and keep your current tool running until the numbers agree. We do the setup with you.'],
  },
  {
    q: 'You run a parts store and an agency. Why would I put my business in a competitor’s software?',
    // Before this page goes live: publish the data-separation policy and link it here, or reword this answer.
    a: [
      'Fair question. Each business is its own company in OneApp, with its own roles, and the AI works within those roles, rechecked on every call. Who on our team can see your data, and how our own store and agency are kept apart from it, is set out in our data-separation policy.',
      'OneApp is the software. Webaholics is the team, and an agency agreement is optional after onboarding.',
    ],
  },
  {
    q: 'Do I have to hire an agency?',
    a: [
      'No. New customers start with onboarding from Webaholics, the team behind OneApp. After that, an ongoing agency agreement is optional.',
    ],
  },
  {
    q: 'Which marketplaces and ad platforms does it work with?',
    a: [
      'Amazon, eBay and Walmart for selling. Google Ads, Google Analytics, Search Console and Merchant Center for marketing. Others aren’t supported, so if you rely on them, your Keep List will say Keep.',
    ],
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-[#ece9ef] bg-white text-[#17131d]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[34px] px-6 py-28">
        <h2 className="text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] font-semibold tracking-[-0.06em]">Fair questions.</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-x-12 gap-y-7">
          {QUESTIONS.map(({ q, a }) => (
            <div key={q} className="flex flex-col gap-2.5 border-t border-[#e2dee7] pt-[22px]">
              <h3 className="text-[20px] leading-[1.3] font-semibold">{q}</h3>
              {a.map((paragraph) => (
                <p key={paragraph} className="text-base leading-[1.6] text-[#4d4856]">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
