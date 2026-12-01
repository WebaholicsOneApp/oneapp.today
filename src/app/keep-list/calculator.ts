import { DATA, PLAN_NAMES, type BillLine, type Door, type PlanKey } from './data';

/** $1,234.50 style, sign dropped (callers say "more" or "less"). */
export function money(n: number): string {
  const [whole = '0', cents = '00'] = Math.abs(n).toFixed(2).split('.');
  let out = '';
  for (let k = 0; k < whole.length; k++) {
    if (k > 0 && (whole.length - k) % 3 === 0) out += ',';
    out += whole[k];
  }
  return `$${out}.${cents}`;
}

const sum = (list: BillLine[]) => list.reduce((total, line) => total + line.price, 0);

/** The hero receipt: every line at list price against OneApp Growth. */
export function receiptFor(door: Door) {
  const d = DATA[door];
  const covered = sum(d.bill.filter((b) => b.st === 'cov'));
  const kept = sum(d.bill.filter((b) => b.st !== 'cov'));
  const plan = d.prices.growth;
  return {
    who: d.who,
    lines: d.bill,
    before: covered + kept,
    planLabel: `OneApp Growth${d.planSuffix}`,
    plan,
    kept,
    after: plan + kept,
    saving: covered - plan,
  };
}

export type CalcState = 'saves' | 'even' | 'costsMore';

/** The "Check the math on your own bill" calculator. `off` holds unticked covered lines by id. */
export function calcFor(door: Door, plan: PlanKey, off: Record<string, boolean>) {
  const d = DATA[door];
  const coveredLines = d.bill.filter((b) => b.st === 'cov');
  const covered = sum(coveredLines.filter((b) => !off[b.id]));
  const planPrice = d.prices[plan];
  const diff = covered - planPrice;
  const state: CalcState = Math.abs(diff) < 0.005 ? 'even' : diff > 0 ? 'saves' : 'costsMore';
  return {
    who: d.who,
    coveredLines,
    keepLines: d.bill.filter((b) => b.st !== 'cov'),
    covered,
    planLabel: `OneApp ${PLAN_NAMES[plan]}${d.planSuffix}`,
    planPrice,
    diff,
    state,
  };
}

/** Text for the Keep List form when someone sends their ticked calculator lines. */
export function tickedAsText(door: Door, off: Record<string, boolean>): string {
  return DATA[door].bill
    .filter((b) => b.st === 'cov' && !off[b.id])
    .map((b) => `${b.name}, ${money(b.price)} a month`)
    .join('\n');
}
