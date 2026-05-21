/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { CashOnlyBanner } from './components/CashOnlyBanner';
import { HistorySection } from './components/HistorySection';
import { Footer } from './components/Footer';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="relative min-h-screen selection:bg-heritage-red selection:text-white">
      {/* Heritage Noise/Pinstripe Overlay */}
      <div className="noise-overlay" />
      
      <Navigation />
      
      <main>
        <Hero />
        <CashOnlyBanner />
        <MenuSection />
        <HistorySection />
      </main>

      <Footer />
      
      {/* Sensory Detail: Subtle Film Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[60] bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')] opacity-[0.03]" />
    </div>
  );
}

