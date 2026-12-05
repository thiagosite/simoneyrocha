import { ArrowRight, Check, CreditCard, MessageCircle, Truck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BookShowcase } from './BookShowcase';
import { Reveal } from './MotionPrimitives';

interface PurchaseSectionProps {
  onOpenModal: (intent: 'checkout' | 'whatsapp') => void;
}

export function PurchaseSection({ onOpenModal }: PurchaseSectionProps) {
  const checkoutUrl = SITE_CONFIG.commerce.checkoutUrl.trim();
  const whatsappUrl = SITE_CONFIG.commerce.whatsappUrl.trim();

  return (
    <section
      id="compra"
      aria-labelledby="compra-titulo"
      className="relative z-10 border-t border-[#DDD0BE] bg-[#F3ECE1]/80 py-12 sm:py-16 backdrop-blur-[1px]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="rounded-sm border border-[#D5C6B2] bg-[#FBF7F0]/95 p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-24px_rgba(38,25,19,0.16)]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Livro em 3D na seção de oferta */}
            <Reveal className="lg:col-span-5 flex flex-col items-center justify-center">
              <BookShowcase size="offer" />
            </Reveal>

            {/* Oferta comercial com ancoragem de preço */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#A87B36]">
                Oferta especial de lançamento
              </p>
              <h2
                id="compra-titulo"
                className="mt-2.5 font-serif text-[clamp(1.85rem,3.2vw,2.7rem)] leading-[1.15] font-semibold text-[#261913] text-balance"
              >
                Sua jornada de reflexão pode começar com esta leitura.
              </h2>

              <div className="mt-6 border-y border-[#DDD0BE] py-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#261913]">
                      {SITE_CONFIG.book.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#5C4A3E]">
                      Por {SITE_CONFIG.book.author}
                    </p>
                  </div>

                  {/* Preço De R$ 80,00 pequeno -> por R$ 65,50 maior */}
                  <div className="sm:text-right">
                    <span className="block font-sans text-sm text-[#7A6658] line-through tabular-nums">
                      De {SITE_CONFIG.commerce.originalPriceFormatted}
                    </span>
                    <div className="mt-0.5 flex items-baseline sm:justify-end gap-2">
                      <span className="font-sans text-sm font-medium text-[#5C4A3E]">por</span>
                      <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#261913] tabular-nums">
                        {SITE_CONFIG.commerce.priceFormatted}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Formas de pagamento e prazo */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <CreditCard
                    className="mt-0.5 h-4 w-4 text-[#A87B36] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#8C6429]">
                      Formas de pagamento
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-[#261913]">
                      {SITE_CONFIG.commerce.paymentMethods.map((method) => (
                        <li key={method} className="flex items-center gap-2">
                          <Check
                            className="h-3.5 w-3.5 text-[#A87B36] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{method}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Truck className="mt-0.5 h-4 w-4 text-[#A87B36] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#8C6429]">
                      Prazo de entrega
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#261913]">
                      {SITE_CONFIG.commerce.deliveryTimeframe}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C4A3E]">
                      Para confirmar detalhes específicos de entrega e frete, fale pelo WhatsApp.
                    </p>
                  </div>
                </div>
              </div>

              {/* Botões de ação */}
              <div className="mt-8">
                <div className="flex flex-col sm:flex-row gap-3.5">
                  {checkoutUrl ? (
                    <a
                      href={checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm bg-[#3B2318] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FBF7F0] transition-colors duration-200 hover:bg-[#23150F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87B36]"
                    >
                      <span>Comprar meu exemplar</span>
                      <ArrowRight className="h-4 w-4 text-[#C89B54]" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenModal('checkout')}
                      className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm bg-[#3B2318] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FBF7F0] transition-colors duration-200 hover:bg-[#23150F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87B36]"
                    >
                      <span>Comprar meu exemplar</span>
                      <ArrowRight className="h-4 w-4 text-[#C89B54]" aria-hidden="true" />
                    </button>
                  )}

                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm border border-[#3B2318]/30 bg-transparent px-6 py-3.5 text-sm font-medium text-[#261913] transition-colors duration-200 hover:border-[#3B2318] hover:bg-[#F3ECE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87B36]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#8C6429] shrink-0" aria-hidden="true" />
                      <span>Tenho dúvidas. Quero falar pelo WhatsApp</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenModal('whatsapp')}
                      className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm border border-[#3B2318]/30 bg-transparent px-6 py-3.5 text-sm font-medium text-[#261913] transition-colors duration-200 hover:border-[#3B2318] hover:bg-[#F3ECE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87B36]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#8C6429] shrink-0" aria-hidden="true" />
                      <span>Tenho dúvidas. Quero falar pelo WhatsApp</span>
                    </button>
                  )}
                </div>

                <p className="mt-3 text-[13px] font-medium text-[#8C6429]">
                  {SITE_CONFIG.commerce.urgencyNote}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
