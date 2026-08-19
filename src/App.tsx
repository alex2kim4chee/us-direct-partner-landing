import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { TrustSection } from './components/TrustSection';
import { TiersSection } from './components/TiersSection';
import { TeamBonusSection } from './components/TeamBonusSection';
import { ProductsSection } from './components/ProductsSection';
import { NoHassleSection } from './components/NoHassleSection';
import { SocialProofSection } from './components/SocialProofSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { StickyCta } from './components/StickyCta';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0C10] text-white font-sans antialiased selection:bg-[#BBFF00] selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <TrustSection />
        <TiersSection />
        <TeamBonusSection />
        <ProductsSection />
        <NoHassleSection />
        <SocialProofSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <StickyCta />
    </div>
  );
}
