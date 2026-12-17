import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorialIntro } from './components/EditorialIntro';
import { HowYourDayGoes } from './components/HowYourDayGoes';
import { WhatYouTakeHome } from './components/WhatYouTakeHome';
import { WhoThisDayIsFor } from './components/WhoThisDayIsFor';
import { ChooseYourDay } from './components/ChooseYourDay';
import { ReserveYourSeat } from './components/ReserveYourSeat';
import { FaqSection } from './components/FaqSection';
import { BottomCtaBanner } from './components/BottomCtaBanner';
import { Footer } from './components/Footer';
import { WhatsAppFloater } from './components/WhatsAppFloater';

export default function App() {
  const [selectedChoice, setSelectedChoice] = useState('');

  const handleSelectTier = (choiceValue) => {
    setSelectedChoice(choiceValue);
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1a1a1a]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <EditorialIntro />
        <HowYourDayGoes onSelectSession={handleSelectTier} />
        <WhatYouTakeHome />
        <WhoThisDayIsFor />
        <ChooseYourDay onSelectTier={handleSelectTier} />
        <ReserveYourSeat
          selectedChoice={selectedChoice}
          onChoiceChange={setSelectedChoice}
        />
        <FaqSection />
        <BottomCtaBanner />
      </main>
      <Footer />
      <WhatsAppFloater />
    </div>
  );
}
