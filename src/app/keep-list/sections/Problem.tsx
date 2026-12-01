const SALESFORCE_SMB_TRENDS =
  'https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/resources/smb-trends-report-6th-edition_Salesforce.pdf';

const STATS = [
  {
    value: '53%',
    text: 'of small-business leaders say their data often doesn’t match from one tool to the next.',
    source: 'Salesforce, Small and Medium Business Trends, 2024',
    href: SALESFORCE_SMB_TRENDS,
    detail: '3,350 leaders at firms of 200 or fewer.',
  },
  {
    value: '25 hours',
    text: 'a week per business spent re-keying or reconciling data between apps, by owners’ own estimate.',
    source: 'Intuit QuickBooks Business Solutions Survey, 2024',
    href: 'https://erp.intuit.com/blog/research/business-solutions-survey-2024/',
    detail: '630 owners and executives of US firms with 10 to 99 staff.',
  },
  {
    value: '46%',
    text: 'feel overwhelmed by the number of business tools they use.',
    source: 'Salesforce, Small and Medium Business Trends, 2024',
    href: SALESFORCE_SMB_TRENDS,
    detail: 'Same survey.',
  },
];

export function Problem() {
  return (
    <section className="border-t border-[#1f1a27] bg-[#0b0a10] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-9 px-6 pt-[84px] pb-[72px]">
        <h2 className="text-[clamp(2.2rem,4vw,3.4rem)] leading-none font-semibold tracking-[-0.05em] text-balance">
          Each app made sense. The total doesn’t.
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
          {STATS.map((stat) => (
            <li key={stat.value} className="flex flex-col gap-3.5 rounded-[28px] border border-[#241e2d] bg-[#15121b] p-[30px]">
              <p className="text-[64px] leading-none font-semibold tracking-[-0.05em]">{stat.value}</p>
              <p className="text-[17px] leading-[1.5] text-[#c4c1cc]">{stat.text}</p>
              <p className="text-[13px] leading-[1.5] text-[#a9a6b2]">
                <a
                  href={stat.href}
                  className="rounded-sm text-[#a9a6b2] underline hover:text-[#c4c1cc] focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-white!"
                >
                  {stat.source}
                </a>
                . {stat.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
