"use client";

import { useState } from 'react';
import type { Door } from './data';
import { Calculator } from './sections/Calculator';
import { Coverage } from './sections/Coverage';
import { Faq } from './sections/Faq';
import { Footer } from './sections/Footer';
import { DemoSection, KeepListSection } from './sections/Forms';
import { Growth } from './sections/Growth';
import { Hero } from './sections/Hero';
import { Nav } from './sections/Nav';
import { Pricing } from './sections/Pricing';
import { Problem } from './sections/Problem';
import { Proof } from './sections/Proof';
import { Switching } from './sections/Switching';
import { TwoParts } from './sections/TwoParts';

/**
 * The /keep-list campaign page, in the canvas order.
 * `door` is shared by the hero and coverage toggles, the calculator and the Keep List form.
 * `prefill` carries the calculator's ticked lines into the Keep List form.
 */
export function KeepListPageContent() {
  const [door, setDoor] = useState<Door>('seller');
  const [prefill, setPrefill] = useState('');

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0b0a10] font-sans text-white">
      <Nav />
      {/* No top padding here: the Hero pads itself below the fixed 80px nav. */}
      <main>
        <Hero door={door} setDoor={setDoor} />
        <Problem />
        <TwoParts />
        <Coverage door={door} setDoor={setDoor} />
        {/* Remounting on a door change resets the ticks, the plan and the calculator_used flag. */}
        <Calculator key={door} door={door} onUseTicked={setPrefill} />
        <Growth />
        <Proof />
        <Switching />
        <Pricing />
        <Faq />
        <DemoSection />
        <KeepListSection door={door} prefill={prefill} />
      </main>
      <Footer />
    </div>
  );
}
