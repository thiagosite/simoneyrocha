import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface BookShowcaseProps {
  size?: 'showcase' | 'offer';
  className?: string;
}

/**
 * Renderização 3D realista do livro com lombada, bloco de páginas em perspectiva
 * e sombreamento direcional sob o exemplar.
 * Preserva integralmente a capa original sem alterar ilustrações ou textos.
 */
export function BookShowcase({ size = 'showcase', className = '' }: BookShowcaseProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const coverUrl = SITE_CONFIG.media.bookCoverUrl.trim();
  const hasRealCover = Boolean(coverUrl) && !imageFailed;

  const dimensions =
    size === 'offer'
      ? 'w-[230px] h-[345px] sm:w-[265px] sm:h-[398px] lg:w-[285px] lg:h-[428px]'
      : 'w-[250px] h-[375px] sm:w-[290px] sm:h-[435px] lg:w-[320px] lg:h-[480px]';

  return (
    <div className={`relative flex flex-col items-center justify-center py-6 ${className}`}>
      {/* Brilho suave ambiente atrás do exemplar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[75%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#C89B54]/22 via-[#EAE0D2]/30 to-transparent blur-2xl"
      />

      {/* Cena 3D */}
      <div className="book-scene relative z-10">
        <div className={`book-3d relative ${dimensions} select-none`}>
          {/* Face Frontal (Capa Original Intacta) */}
          <div
            className="absolute inset-0 overflow-hidden rounded-r-[4px] rounded-l-[2px] bg-[#23150F] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
            style={{ transform: 'translateZ(18px)' }}
          >
            {hasRealCover ? (
              <img
                src={coverUrl}
                alt={`Capa oficial do livro ${SITE_CONFIG.book.title}, de ${SITE_CONFIG.book.author}`}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#23150F] p-6 text-center text-[#FBF7F0]">
                <p className="font-serif text-xl font-semibold">{SITE_CONFIG.book.title}</p>
                <p className="mt-2 text-xs text-[#C89B54]">{SITE_CONFIG.book.author}</p>
              </div>
            )}

            {/* Vinco natural da lombada + reflexo acetinado sutil de estúdio */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/35 via-white/15 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.1]"
            />
          </div>

          {/* Face Traseira (Contracapa) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[3px] bg-[#1C110C]"
            style={{ transform: 'translateZ(-18px) rotateY(180deg)' }}
          />

          {/* Lombada Esquerda em 3D */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-[-18px] flex w-[36px] items-center justify-center overflow-hidden bg-gradient-to-r from-[#1A100B] via-[#2D1C14] to-[#23150F] shadow-[inset_0_0_8px_rgba(0,0,0,0.45)]"
            style={{ transform: 'rotateY(-90deg)' }}
          >
            <span className="whitespace-nowrap -rotate-90 font-serif text-[10px] tracking-[0.22em] uppercase text-[#C89B54]/85">
              {SITE_CONFIG.book.title} · {SITE_CONFIG.book.author}
            </span>
          </div>

          {/* Miolo de Páginas Direito em 3D */}
          <div
            aria-hidden="true"
            className="absolute top-[4px] bottom-[4px] right-[-15px] w-[32px] border-y border-[#C7B79E]"
            style={{
              transform: 'rotateY(90deg)',
              backgroundImage:
                'repeating-linear-gradient(to right, #F3EBD9 0px, #F3EBD9 2px, #DFD2BC 2px, #DFD2BC 3px)',
              boxShadow: 'inset 0 0 12px rgba(38, 25, 19, 0.22)',
            }}
          />

          {/* Borda Superior das Páginas */}
          <div
            aria-hidden="true"
            className="absolute top-[-14px] left-[2px] right-[4px] h-[32px]"
            style={{
              transform: 'rotateX(90deg)',
              backgroundImage:
                'repeating-linear-gradient(to bottom, #F4EDE0 0px, #F4EDE0 2px, #E1D5C1 2px, #E1D5C1 3px)',
            }}
          />

          {/* Borda Inferior das Páginas */}
          <div
            aria-hidden="true"
            className="absolute bottom-[-14px] left-[2px] right-[4px] h-[32px]"
            style={{
              transform: 'rotateX(-90deg)',
              backgroundImage:
                'repeating-linear-gradient(to bottom, #DFD2BC 0px, #DFD2BC 2px, #CEC0A8 2px, #CEC0A8 3px)',
            }}
          />
        </div>
      </div>

      {/* Sombreamento Realista em Camadas sob o Livro 3D */}
      <div aria-hidden="true" className="pointer-events-none relative -mt-2 h-10 w-[85%] max-w-[330px]">
        {/* Sombra de contato principal (mais escura e concentrada sob a base inclinada) */}
        <div className="mx-auto h-5 w-[76%] -translate-x-2 rounded-[100%] bg-[#1B100B]/42 blur-md" />
        {/* Sombra ambiente difusa projetada sobre a superfície */}
        <div className="mx-auto -mt-3 h-7 w-[96%] rounded-[100%] bg-[#261913]/22 blur-xl" />
      </div>
    </div>
  );
}
