// Copy and example numbers for the Keep List campaign page.
// Example bills use vendors' list prices read 27 Nov 2026, monthly billing.
// Every covered line is a live feature; beta features stay out of the math.

export type Door = 'seller' | 'service';
export type PlanKey = 'starter' | 'growth' | 'scale';
export type StampKind = 'cov' | 'with' | 'keep';
export type Maturity = 'live' | 'beta';

export type BillLine = { id: string; name: string; price: number; st: StampKind; why?: string };
export type CoverageRow = { job: string; pay: string; s: StampKind; note: string };
export type RetypeItem = { text: string; m: Maturity };

export type DoorData = {
  label: string;
  who: string;
  planSuffix: string;
  prices: Record<PlanKey, number>;
  bill: BillLine[];
  rows: CoverageRow[];
  retype: RetypeItem[];
};

export const DOORS: Door[] = ['seller', 'service'];
export const PLAN_KEYS: PlanKey[] = ['starter', 'growth', 'scale'];
export const PLAN_NAMES: Record<PlanKey, string> = { starter: 'Starter', growth: 'Growth', scale: 'Scale' };

export const DATA: Record<Door, DoorData> = {
  seller: {
    label: 'I sell online',
    who: 'a 5-person online seller',
    planSuffix: ', ecommerce',
    prices: { starter: 249, growth: 349, scale: 549 },
    bill: [
      { id: 's1', name: 'Multichannel listing tool', price: 79, st: 'cov' },
      { id: 's2', name: 'Repricer', price: 99, st: 'cov' },
      { id: 's3', name: 'Inventory app', price: 129, st: 'cov' },
      { id: 's4', name: 'Marketplace helpdesk', price: 55, st: 'cov' },
      { id: 's6', name: 'Project management, 5 seats', price: 67.45, st: 'cov' },
      { id: 's7', name: 'Shipping software', price: 39.99, st: 'with', why: 'Labels print through it' },
      { id: 's8', name: 'Email marketing', price: 60, st: 'keep', why: 'OneApp sends no newsletters' },
      { id: 's9', name: 'Accounting', price: 85, st: 'keep', why: 'Your books stay here' },
    ],
    rows: [
      { job: 'List on Amazon, eBay and Walmart', pay: 'Multichannel listing tool', s: 'cov', note: 'Live. Those three marketplaces only' },
      { job: 'Reprice from your real cost', pay: 'Repricer', s: 'cov', note: 'Live. Rules you write, with floors and MAP. On Walmart and Amazon Automate Pricing, the marketplace sets the live price within your limits. No buy box promise' },
      { job: 'Stock, locations, receiving and counts', pay: 'Inventory app', s: 'cov', note: 'Live. Stock you ship yourself. No FBA' },
      { job: 'Your marketplace and store orders in one queue', pay: 'Order management', s: 'cov', note: 'Live. Amazon, eBay, Walmart and a store that runs on OneApp' },
      { job: 'Answer buyer messages', pay: 'Marketplace helpdesk', s: 'cov', note: 'Live. No saved replies yet. AI drafts in beta' },
      { job: 'Profit per order after fees', pay: 'Profit analytics app', s: 'cov', note: 'Live. Only as accurate as your cost data' },
      { job: 'Google Shopping feed', pay: 'Feed tool', s: 'cov', note: 'Live. Google only, for a store that runs on OneApp' },
      { job: 'Team tasks and time', pay: 'Project and time tools', s: 'cov', note: 'Live. No Gantt chart or task dependencies' },
      { job: 'Payments', pay: 'Stripe or Authorize.net', s: 'with', note: 'Money lands in your own account' },
      { job: 'Shipping labels', pay: 'ShipStation, Veeqo or Amazon Buy Shipping', s: 'with', note: 'Labels print in OneApp through your account' },
      { job: 'Newsletters and campaigns', pay: 'Email marketing', s: 'keep', note: 'OneApp sends order emails, not newsletters' },
      { job: 'Books and payroll', pay: 'Accounting and payroll', s: 'keep', note: 'OneApp doesn’t do them' },
    ],
    retype: [
      { text: 'Tracking posts back to Amazon, eBay and Walmart.', m: 'live' },
      { text: 'Dropship orders go to supported distributors without retyping.', m: 'live' },
    ],
  },
  service: {
    label: 'I run a service business',
    who: 'a 5-person service business',
    planSuffix: '',
    prices: { starter: 199, growth: 299, scale: 499 },
    bill: [
      { id: 'v1', name: 'CRM, 3 seats', price: 147, st: 'cov' },
      { id: 'v2', name: 'Shared inbox, 3 seats', price: 90, st: 'cov' },
      { id: 'v3', name: 'Invoicing', price: 43, st: 'cov' },
      { id: 'v4', name: 'Project management, 5 seats', price: 67.45, st: 'cov' },
      { id: 'v5', name: 'Time tracking, 5 seats', price: 55, st: 'cov' },
      { id: 'v6', name: 'Reporting dashboard', price: 54, st: 'cov' },
      { id: 'v7', name: 'Business phone, 5 users', price: 150, st: 'keep', why: 'Your desk phones stay' },
      { id: 'v8', name: 'Email marketing', price: 60, st: 'keep', why: 'OneApp sends no newsletters' },
      { id: 'v9', name: 'Accounting', price: 85, st: 'keep', why: 'Your books stay here' },
    ],
    rows: [
      { job: 'Sales pipeline', pay: 'CRM', s: 'cov', note: 'Live. No email sequences or workflow builder' },
      { job: 'Texts, web chat and email in one inbox', pay: 'Inbox and texting apps', s: 'cov', note: 'Live. One-to-one texts only, no mass texting. No social inboxes or shared mailbox' },
      { job: 'Invoices, recurring billing, autopay', pay: 'Invoicing app', s: 'cov', note: 'Live. Invoices don’t sync to your accounting' },
      { job: 'Tasks, projects and timesheets', pay: 'Project and time tools', s: 'cov', note: 'Live. No billable rates or timesheet export' },
      { job: 'Sales, pipeline and traffic in one view', pay: 'Reporting dashboard', s: 'cov', note: 'Live. Google sources plus OneApp data' },
      { job: 'Answer calls, book and transfer', pay: 'AI receptionist', s: 'cov', note: 'Beta. Minutes included by plan' },
      { job: 'Booking links', pay: 'Scheduling tool', s: 'cov', note: 'Beta. Google Calendar only, no reminders' },
      { job: 'Website changes by chat', pay: 'Website builder', s: 'cov', note: 'Beta. We set the site up; hosting is separate' },
      { job: 'Payments', pay: 'Stripe', s: 'with', note: 'Money lands in your own Stripe account' },
      { job: 'Ads and analytics', pay: 'Google Ads and Analytics', s: 'with', note: 'They stay your accounts. OneApp connects' },
      { job: 'Desk phones', pay: 'Business phone system', s: 'keep', note: 'OneApp numbers ring the phones you have' },
      { job: 'Newsletters, books and payroll', pay: 'Email marketing, accounting, payroll', s: 'keep', note: 'OneApp doesn’t do them' },
    ],
    retype: [
      { text: 'Recurring invoices charge the card on file on schedule.', m: 'live' },
      { text: 'Calls the AI phone agent answers land in your pipeline as leads.', m: 'beta' },
    ],
  },
};
