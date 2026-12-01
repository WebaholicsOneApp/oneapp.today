"use client";

import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '~/lib/analytics';

const LINKS = [
  { href: '#cover', label: 'What we cover' },
  { href: '#ai', label: 'The AI' },
  { href: '#proof', label: 'Proof' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
] as const;

const CTA_LABEL = 'Get your Keep List';
const FOCUS = 'focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-white!';

export function Nav() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Escape closes the mobile menu and hands focus back to its button.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const trackCta = () => trackEvent('cta_click', { label: CTA_LABEL, position: 'nav' });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#0b0a10]/90 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-2 px-4 min-[360px]:gap-4 min-[360px]:px-6">
        <a href="#top" onClick={() => setOpen(false)} className={`flex shrink-0 items-center rounded-md ${FOCUS}`}>
          <Image src="/oneapp-logo.png" alt="OneApp" width={220} height={72} className="h-9 w-auto" loading="eager" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[26px] text-[15px]">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={`rounded-sm text-[#c9c6d0] hover:text-white ${FOCUS}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 min-[360px]:gap-3 lg:gap-[18px]">
          <a
            href="https://prod.oneapp.today/"
            className={`inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-white/25 px-2.5 py-3 text-sm font-semibold text-white hover:border-white/50 hover:bg-white/10 min-[360px]:px-3 sm:px-4 ${FOCUS}`}
          >
            Client login
          </a>
          <a
            href="#keep-list"
            onClick={trackCta}
            className={`hidden min-h-11 items-center whitespace-nowrap rounded-full bg-white px-5 text-[15px] font-semibold text-[#0b0a10] hover:bg-[#ece9ef] sm:inline-flex ${FOCUS}`}
          >
            {CTA_LABEL}
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="keep-list-menu"
            className={`grid h-11 w-11 cursor-pointer place-items-center rounded-lg text-white lg:hidden ${FOCUS}`}
          >
            {open ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div id="keep-list-menu" hidden={!open} className="border-t border-white/10 bg-[#111019] px-4 pb-6 min-[360px]:px-6 lg:hidden">
        <nav aria-label="Main">
          <ul>
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-white/[0.06] py-4 text-[15px] text-[#c9c6d0] hover:text-white ${FOCUS}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#keep-list"
          onClick={() => {
            trackCta();
            setOpen(false);
          }}
          className={`mt-5 flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-[#0b0a10] hover:bg-[#ece9ef] sm:hidden ${FOCUS}`}
        >
          {CTA_LABEL}
        </a>
      </div>
    </header>
  );
}
