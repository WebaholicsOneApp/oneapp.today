import type { ReactNode } from 'react';
import type { Maturity, StampKind } from './data';

// Shared marks for the Keep List page. Colours match the campaign canvas.

const RECEIPT_TAG: Record<StampKind, { label: string; className: string }> = {
  cov: { label: 'COVERED', className: 'bg-[#69f7d3] text-[#0b0a10]' },
  with: { label: 'WORKS WITH', className: 'bg-[#efe6f8] text-[#5f1690]' },
  keep: { label: 'KEEP', className: 'bg-[#e6e2ea] text-[#3b3644]' },
};

/** Uppercase stamp used on receipts and bills (COVERED / WORKS WITH / KEEP). */
export function StampTag({ st }: { st: StampKind }) {
  const tag = RECEIPT_TAG[st];
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2 py-[3px] font-mono text-[10px] font-bold tracking-[0.1em] ${tag.className}`}>
      {tag.label}
    </span>
  );
}

const TABLE_CHIP: Record<StampKind, { label: string; className: string }> = {
  cov: { label: 'Covered', className: 'border-[#69f7d3] bg-[#69f7d3] text-[#0b0a10]' },
  with: { label: 'Works with', className: 'border-[#d9c3ef] bg-[#efe6f8] text-[#5f1690]' },
  keep: { label: 'Keep', className: 'border-[#d5d0db] bg-[#ece9ef] text-[#3b3644]' },
};

/** Sentence-case chip used in the coverage tables. */
export function CoverageChip({ st }: { st: StampKind }) {
  const chip = TABLE_CHIP[st];
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full border px-3 py-[5px] text-[12px] font-bold tracking-[0.06em] ${chip.className}`}>
      {chip.label}
    </span>
  );
}

const MATURITY_TAG: Record<'dark' | 'light', Record<Maturity, string>> = {
  dark: {
    live: 'border-[#69f7d3] bg-[#69f7d3] text-[#0b0a10]',
    beta: 'border-[#3a3245] bg-transparent text-[#c4c1cc]',
  },
  light: {
    live: 'border-[#69f7d3] bg-[#69f7d3] text-[#0b0a10]',
    beta: 'border-[#cfc9d6] bg-white text-[#4d4856]',
  },
};

/** LIVE or BETA tag. Use tone="light" on the pale sections. */
export function MaturityTag({ m, tone = 'dark' }: { m: Maturity; tone?: 'dark' | 'light' }) {
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full border px-2 py-[2px] align-middle font-mono text-[10px] font-bold tracking-[0.14em] ${MATURITY_TAG[tone][m]}`}>
      {m === 'live' ? 'LIVE' : 'BETA'}
    </span>
  );
}

/** Small uppercase label above a heading. */
export function Eyebrow({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <p className={`font-mono text-xs font-bold tracking-[0.2em] ${tone === 'dark' ? 'text-[#ce7bff]' : 'text-[#8b26ca]'}`}>
      {children}
    </p>
  );
}

/** "Keep what we don't." style gradient text. */
export function GradientText({ children }: { children: ReactNode }) {
  return (
    <span className="bg-[linear-gradient(90deg,#d46fff,#ad4bff_55%,#6e5cff)] bg-clip-text text-transparent">
      {children}
    </span>
  );
}
