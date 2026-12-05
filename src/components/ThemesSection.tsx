import { Reveal } from './MotionPrimitives';

const BOOK_THEMES = [
  {
    number: '01',
    title: 'Fé e espiritualidade',
    description: 'Uma reflexão sobre a importância da fé na caminhada e nos processos da vida.',
  },
  {
    number: '02',
    title: 'Autoconhecimento',
    description:
      'Um convite para compreender melhor os próprios sentimentos, pensamentos e experiências.',
  },
  {
    number: '03',
    title: 'Dor e reconstrução',
    description:
      'Reflexões sobre como reconhecer as marcas da própria história e encontrar novos caminhos.',
  },
  {
    number: '04',
    title: 'Identidade feminina',
    description:
      'Uma abordagem sobre identidade, fortalecimento interior e valorização de quem se é.',
  },
  {
    number: '05',
    title: 'Emoções',
    description:
      'A importância de reconhecer e compreender aquilo que acontece dentro de nós.',
  },
  {
    number: '06',
    title: 'Propósito',
    description: 'Uma reflexão sobre significado, direção e propósito em cada etapa da vida.',
  },
];

export function ThemesSection() {
  return (
    <section
      id="temas"
      aria-labelledby="temas-titulo"
      className="relative z-10 border-y border-[#DDD0BE]/80 bg-[#F3ECE1]/80 py-12 sm:py-16 backdrop-blur-[1px]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <Reveal className="max-w-2xl">
          <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#A87B36]">
            Temas abordados na obra
          </p>
          <h2
            id="temas-titulo"
            className="mt-2.5 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.16] font-semibold text-[#261913] text-balance"
          >
            Temas que convidam você a olhar para dentro.
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BOOK_THEMES.map((theme, idx) => (
            <Reveal key={theme.number} delay={idx * 0.05} yOffset={22}>
              <article className="flex h-full flex-col justify-between rounded-sm border border-[#DDD0BE] bg-[#FBF7F0]/95 p-5 sm:p-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#C89B54]/60">
                <div>
                  <div className="flex items-center justify-between border-b border-[#EAE0D2] pb-3">
                    <span className="font-sans text-xs font-semibold tracking-[0.16em] text-[#A87B36] tabular-nums">
                      {theme.number}
                    </span>
                    <span className="h-px w-5 bg-[#C89B54]/60" aria-hidden="true" />
                  </div>

                  <h3 className="mt-3.5 font-serif text-xl font-semibold text-[#261913]">
                    {theme.title}
                  </h3>

                  <p className="mt-2 text-sm sm:text-[15px] leading-[1.62] text-[#4E3B31]">
                    {theme.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
