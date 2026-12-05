import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';
import { HeroDynamicBackdrop } from './DynamicBackdrop';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden text-[#FBF7F0] pt-6 pb-0 sm:pt-8 lg:pt-10"
    >
      <HeroDynamicBackdrop />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Título com a maior promessa + Preço + Botão ÚLTIMAS UNIDADES à esquerda */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:col-span-7 pb-2 sm:pb-10 lg:pb-14 text-center lg:text-left"
          >
            <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#E4BD7B]">
              {SITE_CONFIG.book.title} · {SITE_CONFIG.book.author}
            </p>

            <h1 className="mt-2.5 font-serif text-[clamp(1.9rem,3.5vw,3.1rem)] leading-[1.14] font-semibold tracking-tight text-[#FBF7F0] text-balance">
              Atravesse a dor, cure a sua alma e descubra o propósito que transforma a sua história.
            </h1>

            <p className="mt-3 mx-auto lg:mx-0 max-w-lg text-[15px] leading-[1.55] text-[#EAE0D2]">
              Fé, autoconhecimento e restauração emocional para a sua caminhada.
            </p>

            {/* Preço De R$ 80,00 pequeno -> por R$ 65,50 maior */}
            <div className="mt-5 flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2.5 gap-y-1">
              <span className="font-sans text-sm text-[#CBBAA6] line-through tabular-nums">
                De {SITE_CONFIG.commerce.originalPriceFormatted}
              </span>
              <span className="font-sans text-sm text-[#EAE0D2]">por</span>
              <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#E8C17F] tabular-nums">
                {SITE_CONFIG.commerce.priceFormatted}
              </span>
            </div>

            {/* Botão principal ÚLTIMAS UNIDADES + aviso abaixo */}
            <div className="mt-5 flex flex-col items-center lg:items-start">
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <a
                  href="#compra"
                  className="inline-flex w-full sm:w-auto min-h-[50px] items-center justify-center gap-3 rounded-sm bg-gradient-to-r from-[#D5AA62] via-[#C89B54] to-[#B7883E] px-8 py-3.5 text-sm sm:text-base font-semibold tracking-wide text-[#1B0F0A] shadow-[0_14px_34px_-8px_rgba(200,155,84,0.5)] transition-all duration-200 hover:brightness-105 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBF7F0]"
                >
                  <span>ÚLTIMAS UNIDADES</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#livro-3d"
                  className="inline-flex w-full sm:w-auto min-h-[46px] items-center justify-center rounded-sm border border-[#FBF7F0]/25 px-5 py-2.5 text-sm font-medium text-[#FBF7F0] transition-colors duration-200 hover:border-[#C89B54] hover:bg-[#3B2318]/50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B54]"
                >
                  Conhecer a obra
                </a>
              </div>

              <p className="mt-2.5 text-[13px] font-medium text-[#E8C17F]">
                {SITE_CONFIG.commerce.urgencyNote}
              </p>
            </div>
          </motion.div>

          {/* Foto PNG transparente da autora solta ao lado direito do título */}
          <div className="order-2 lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[290px] sm:max-w-[330px] lg:max-w-[390px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-6 inset-x-4 bottom-8 rounded-full bg-radial from-[#D5AA62]/28 via-[#8E573B]/20 to-transparent blur-2xl"
              />

              <motion.img
                src={SITE_CONFIG.media.authorPhotoUrl}
                alt={`${SITE_CONFIG.book.author}, autora do livro ${SITE_CONFIG.book.title}`}
                referrerPolicy="no-referrer"
                animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
                }
                style={{
                  filter: 'drop-shadow(0 20px 36px rgba(0, 0, 0, 0.55))',
                }}
                className="relative z-10 block w-full h-auto object-contain object-bottom select-none will-change-transform"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
