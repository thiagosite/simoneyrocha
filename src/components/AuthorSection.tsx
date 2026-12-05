import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Reveal } from './MotionPrimitives';

const COMPLETED_CREDENTIALS = [
  'Psicanalista clínica com base cristã',
  'Teóloga',
  'Escritora',
  'Palestrante',
];

const ONGOING_STUDIES = [
  'Pós-graduanda em Neurociência, Trauma e Saúde Mental',
  'Pós-graduanda em Psicoterapia Integrativa Cristã',
];

const EDITORIAL_REFLECTIONS = [
  {
    id: 'ref-1',
    phrase: 'Nem toda dor precisa ser escondida. Algumas precisam ser compreendidas.',
    style: 'bg-[#EAE0D2]/90 text-[#261913] border-[#D5C6B2]',
  },
  {
    id: 'ref-2',
    phrase: 'Conhecer a própria história também é uma forma de reencontrar a identidade.',
    style: 'bg-[#2B1911] text-[#FBF7F0] border-[#3E261B]',
  },
  {
    id: 'ref-3',
    phrase: 'A fé pode ser uma fonte de força durante os processos mais difíceis.',
    style: 'bg-[#F3ECE1]/90 text-[#261913] border-[#DDD0BE]',
  },
  {
    id: 'ref-4',
    phrase:
      'Existe um caminho de reflexão entre aquilo que vivemos e aquilo que ainda podemos construir.',
    style: 'bg-[#FBF7F0] text-[#261913] border-[#DDD0BE]',
  },
];

export function AuthorSection() {
  const prefersReducedMotion = useReducedMotion();
  const authorAboutImage =
    SITE_CONFIG.media.authorSecondaryPhotoUrl.trim() || SITE_CONFIG.media.authorPhotoUrl.trim();

  return (
    <section
      id="autora"
      aria-labelledby="autora-titulo"
      className="relative z-10 overflow-hidden bg-gradient-to-b from-[#FBF7F0]/90 via-[#F5EDE1]/85 to-[#EFE4D4]/90 pt-12 sm:pt-16 pb-12 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Segunda foto PNG transparente da autora segurando o livro, sem caixa ao redor */}
          <Reveal className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[310px] sm:max-w-[350px] lg:max-w-[390px]">
              {/* Halo luminoso e círculo dourado suave atrás da autora */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#D5AA62]/28 via-[#EAE0D2]/50 to-transparent blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 left-1/2 h-[290px] w-[290px] sm:h-[330px] sm:w-[330px] -translate-x-1/2 rounded-full border border-[#C89B54]/30"
              />

              <motion.img
                src={authorAboutImage}
                alt={`${SITE_CONFIG.book.author} segurando o livro ${SITE_CONFIG.book.title}`}
                referrerPolicy="no-referrer"
                animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 8, repeat: Infinity, ease: 'easeInOut' }
                }
                style={{
                  filter: 'drop-shadow(0 20px 30px rgba(38, 25, 19, 0.24))',
                }}
                className="relative z-10 block w-full h-auto object-contain select-none will-change-transform"
              />
            </div>
          </Reveal>

          {/* Biografia e Qualificações Profissionais */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#A87B36]">
              Sobre a autora
            </p>
            <h2
              id="autora-titulo"
              className="mt-2 font-serif text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.16] font-semibold text-[#261913] text-balance"
            >
              Conheça {SITE_CONFIG.book.author}
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 border-y border-[#D5C6B2] py-4 sm:grid-cols-2">
              <div>
                <h3 className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8C6429]">
                  Atuação e Formação
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-[#261913]">
                  {COMPLETED_CREDENTIALS.map((credential) => (
                    <li key={credential} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#A87B36] shrink-0"
                      />
                      <span>{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8C6429]">
                  Especializações em andamento
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-[#4E3B31]">
                  {ONGOING_STUDIES.map((study) => (
                    <li key={study} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#A87B36] shrink-0"
                      />
                      <span>{study}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-[15px] leading-[1.68] text-[#4E3B31]">
              <p>
                Simoney Santos Rocha é psicanalista clínica com base cristã, teóloga, escritora e
                palestrante. Atualmente, é pós-graduanda em Neurociência, Trauma e Saúde Mental e em
                Psicoterapia Integrativa Cristã.
              </p>
              <p>
                Sua atuação une fé, emoções e compreensão da alma humana, acolhendo pessoas em seus
                processos de autoconhecimento, fortalecimento emocional e restauração da identidade
                à luz dos princípios bíblicos.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Faixa compacta de reflexões com entrada suave ao rolar */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EDITORIAL_REFLECTIONS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} yOffset={20}>
              <div className={`flex h-full items-center rounded-sm border p-5 ${item.style}`}>
                <p className="font-serif text-[15px] sm:text-base italic leading-relaxed">
                  “{item.phrase}”
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
