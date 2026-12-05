import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Reveal } from './MotionPrimitives';

interface FinalCtaSectionProps {
  onOpenModal: (intent: 'checkout' | 'whatsapp') => void;
}

export function FinalCtaSection({ onOpenModal }: FinalCtaSectionProps) {
  const checkoutUrl = SITE_CONFIG.commerce.checkoutUrl.trim();

  return (
    <section
      aria-labelledby="chamada-final-titulo"
      className="relative z-10 overflow-hidden bg-gradient-to-br from-[#2E1A12] via-[#23150F] to-[#190E0A] py-14 sm:py-18 text-[#FBF7F0]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[620px] -translate-x-1/2 rounded-full bg-radial from-[#C89B54]/14 to-transparent blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-8 text-center">
        <Reveal>
          <div aria-hidden="true" className="mx-auto mb-5 h-px w-16 bg-[#C89B54]/70" />

          <h2
            id="chamada-final-titulo"
            className="font-serif text-[clamp(1.85rem,3.3vw,2.75rem)] leading-[1.16] font-semibold text-[#FBF7F0] text-balance"
          >
            Toda jornada de transformação começa com um olhar para dentro.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] sm:text-base leading-[1.75] text-[#EAE0D2]">
            Permita-se refletir sobre sua história, compreender suas emoções, fortalecer sua fé e
            descobrir novos significados para sua caminhada com{' '}
            <strong className="font-semibold text-[#FBF7F0]">{SITE_CONFIG.book.title}</strong>.
          </p>

          {/* Preço ancorado */}
          <div className="mt-7 flex items-baseline justify-center gap-3">
            <span className="font-sans text-sm text-[#C7B6A4] line-through tabular-nums">
              De {SITE_CONFIG.commerce.originalPriceFormatted}
            </span>
            <span className="font-sans text-sm text-[#EAE0D2]">por</span>
            <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#E8C17F] tabular-nums">
              {SITE_CONFIG.commerce.priceFormatted}
            </span>
          </div>

          <div className="mt-7 flex flex-col items-center">
            {checkoutUrl ? (
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm bg-[#C89B54] px-9 py-4 text-sm sm:text-base font-semibold tracking-wide text-[#1D100B] transition-all duration-200 hover:bg-[#D8AD68] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBF7F0]"
              >
                <span>ÚLTIMAS UNIDADES</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenModal('checkout')}
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm bg-[#C89B54] px-9 py-4 text-sm sm:text-base font-semibold tracking-wide text-[#1D100B] transition-all duration-200 hover:bg-[#D8AD68] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBF7F0]"
              >
                <span>ÚLTIMAS UNIDADES</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <p className="mt-3 text-[13px] sm:text-sm font-medium text-[#E8C17F]">
              {SITE_CONFIG.commerce.urgencyNote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
