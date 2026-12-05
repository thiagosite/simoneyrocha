import { SITE_CONFIG } from '../config/siteConfig';
import { Reveal } from './MotionPrimitives';

/**
 * Seção preparada para depoimentos reais de leitores.
 * Permanece oculta enquanto não houver avaliações reais fornecidas em `SITE_CONFIG.testimonials`.
 */
export function TestimonialsSection() {
  const testimonials = SITE_CONFIG.testimonials;

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="depoimentos-titulo"
      className="border-t border-[#DDD3C4]/80 bg-[#F4EFE6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <Reveal className="max-w-2xl">
          <p className="font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#7A5B2C]">
            Leitoras
          </p>
          <h2
            id="depoimentos-titulo"
            className="mt-3 font-serif text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.15] font-medium text-[#261913] text-balance"
          >
            Experiências e palavras de quem já leu.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <blockquote className="flex h-full flex-col justify-between rounded-sm border border-[#DDD3C4] bg-[#FBF9F5] p-7 sm:p-8">
                <p className="font-serif text-lg italic leading-relaxed text-[#261913]">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-[#EAE2D6] pt-4 text-sm">
                  <cite className="not-italic font-medium text-[#261913]">{item.name}</cite>
                  {item.context && (
                    <span className="block text-xs text-[#6B574B] mt-0.5">{item.context}</span>
                  )}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
