import Image from 'next/image';
import Link from 'next/link';

const LINK = 'inline-flex min-h-6 items-center rounded-sm text-[#c4c1cc] hover:text-white focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-white!';

export function Footer() {
  return (
    <footer className="border-t border-[#1f1a27] bg-[#0b0a10] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start justify-between gap-x-10 gap-y-6 px-6 pt-11 pb-14">
        <div className="flex flex-col gap-2.5">
          <Image src="/oneapp-logo.png" alt="OneApp" width={220} height={72} className="h-9 w-auto" />
          <p className="text-[15px] text-[#c4c1cc]">Cancel what we cover. Keep what we don’t.</p>
          <p className="text-sm text-[#a9a6b2]">Run both until the numbers agree. Then cancel.</p>
        </div>

        <div className="flex max-w-[30em] flex-[1_1_320px] flex-col gap-2.5 text-sm">
          <p className="text-sm leading-[1.6] text-[#a9a6b2]">
            OneApp is the software. Webaholics is the team. An ongoing agency agreement is optional.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col items-start gap-2 text-sm">
          <a href="#pricing" className={LINK}>Pricing</a>
          <Link href="/privacy" className={LINK}>Privacy</Link>
          <a href="https://prod.oneapp.today/" className={LINK}>Client login</a>
          <a href="mailto:info@oneapp.today" className={LINK}>info@oneapp.today</a>
        </nav>
      </div>
      <p className="mx-auto max-w-[1200px] px-6 pb-9 text-[13px] text-[#a9a6b2]">© 2026 OneApp</p>
    </footer>
  );
}
