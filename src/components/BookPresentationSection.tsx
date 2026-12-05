import { BookShowcase } from './BookShowcase';
import { ParallaxLayer, Reveal } from './MotionPrimitives';

const TRANSFORMATION_POINTS = [
  {
    index: '01',
    text: 'Quando a dor precisa ser compreendida.',
  },
  {
    index: '02',
    text: 'Quando a fé precisa ser fortalecida.',
  },
  {
    index: '03',
    text: 'Quando a identidade precisa ser reencontrada.',
  },
  {
    index: '04',
    text: 'Quando o propósito precisa ganhar um novo significado.',
  },
];

export function BookPresentationSection() {
  return (
    <section
      id="livro-3d"
      aria-labelledby="livro-apresentacao-titulo"
      className="relative z-10 bg-[#FBF7F0]/82 py-12 sm:py-16 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Livro em 3D com sombreamento sob ele e leve parallax */}
          <Reveal className="lg:col-span-5 flex flex-col items-center justify-center rounded-sm border border-[#E5DAC8] bg-[#F3ECE1]/75 px-6 py-8 backdrop-blur-[2px]">
            <ParallaxLayer offset={14}>
              <BookShowcase size="showcase" />
            </ParallaxLayer>
            <p className="mt-1 text-center font-serif text-sm italic text-[#5C4A3E]">
              “O processo que atravessa a dor, cura a alma e revela o propósito.”
            </p>
          </Reveal>

          {/* Identificação emocional + Apresentação concisa da obra */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#A87B36]">
              Mais do que uma leitura
            </p>
            <h2
              id="livro-apresentacao-titulo"
              className="mt-2.5 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.16] font-semibold text-[#261913] text-balance"
            >
              Você já sentiu que precisava olhar mais profundamente para dentro de si?
            </h2>

            <div className="mt-5 space-y-3.5 text-[15px] sm:text-base leading-[1.68] text-[#4E3B31] max-w-2xl">
              <p>
                Às vezes, seguimos em frente carregando sentimentos que ainda não compreendemos,
                experiências que deixaram marcas e perguntas que permanecem sem resposta.
              </p>
              <p>
                <strong className="font-semibold text-[#261913]">O Toque da Verdade</strong> une
                espiritualidade e autoconhecimento para conduzir você a uma jornada de reconstrução
                interior, fortalecimento emocional e descoberta de novos significados para a própria
                caminhada.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-[#DDD0BE] pt-5">
              {TRANSFORMATION_POINTS.map((point, idx) => (
                <Reveal key={point.index} delay={0.05 * idx} yOffset={16}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-sans text-xs font-semibold tracking-widest text-[#A87B36] tabular-nums shrink-0">
                      {point.index}
                    </span>
                    <p className="font-serif text-base sm:text-[17px] font-medium leading-snug text-[#261913]">
                      {point.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
