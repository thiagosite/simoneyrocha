import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Reveal } from './MotionPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      aria-labelledby="faq-titulo"
      className="relative z-10 border-t border-[#DDD0BE] bg-[#FBF7F0]/85 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <Reveal className="text-center">
          <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#A87B36]">
            Esclarecimentos
          </p>
          <h2
            id="faq-titulo"
            className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.16] font-semibold text-[#261913] text-balance"
          >
            Dúvidas frequentes
          </h2>
        </Reveal>

        <div className="mt-8 border-t border-[#D5C6B2]">
          {SITE_CONFIG.faq.map((item) => {
            const isOpen = openId === item.id;
            const triggerId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={`border-b border-[#D5C6B2] transition-colors duration-200 ${
                  isOpen ? 'bg-[#F3ECE1]/80' : 'bg-transparent'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-3 sm:px-5 py-5 text-left transition-colors duration-200 hover:bg-[#F3ECE1]/55 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#A87B36]"
                  >
                    <span
                      className={`font-serif text-[17px] sm:text-xl leading-snug font-medium transition-colors duration-200 ${
                        isOpen ? 'text-[#261913]' : 'text-[#3B2318]'
                      }`}
                    >
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        isOpen
                          ? 'rotate-45 border-[#A87B36] bg-[#3B2318] text-[#FBF7F0]'
                          : 'rotate-0 border-[#D5C6B2] bg-[#FBF7F0] text-[#8C6429]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-3 sm:px-5 pb-6 pt-0.5 pr-12 sm:pr-16">
                      <p className="text-[15px] sm:text-base leading-[1.7] text-[#4E3B31]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
