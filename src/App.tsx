/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AcquisitionModal } from './components/AcquisitionModal';
import { AuthorSection } from './components/AuthorSection';
import { BookPresentationSection } from './components/BookPresentationSection';
import { PageScrollBackdrop } from './components/DynamicBackdrop';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { PurchaseSection } from './components/PurchaseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ThemesSection } from './components/ThemesSection';
import { TopBar } from './components/TopBar';

export default function App() {
  const [modalState, setModalState] = useState<{
    open: boolean;
    intent: 'checkout' | 'whatsapp';
  }>({
    open: false,
    intent: 'checkout',
  });

  const handleOpenModal = (intent: 'checkout' | 'whatsapp') => {
    setModalState({ open: true, intent });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, open: false }));
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FBF7F0] text-[#261913]">
      {/* Fundo dinâmico contínuo que acompanha a rolagem da página */}
      <PageScrollBackdrop />

      <TopBar />

      <main className="relative z-10 flex-1">
        <HeroSection />
        <BookPresentationSection />
        <ThemesSection />
        <AuthorSection />
        <PurchaseSection onOpenModal={handleOpenModal} />
        <TestimonialsSection />
        <FaqSection />
        <FinalCtaSection onOpenModal={handleOpenModal} />
      </main>

      <div className="relative z-10">
        <Footer onOpenModal={handleOpenModal} />
      </div>

      <AcquisitionModal
        open={modalState.open}
        intent={modalState.intent}
        onClose={handleCloseModal}
      />
    </div>
  );
}
