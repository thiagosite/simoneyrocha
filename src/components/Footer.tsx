import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface FooterProps {
  onOpenModal: (intent: 'checkout' | 'whatsapp') => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  const whatsappUrl = SITE_CONFIG.commerce.whatsappUrl.trim();

  return (
    <footer className="border-t border-[#3B2318] bg-[#1A100B] py-12 sm:py-14 text-[#EAE0D2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Identidade da obra */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-semibold text-[#FBF7F0]">
              {SITE_CONFIG.book.title}
            </p>
            <p className="mt-1.5 text-sm text-[#C89B54]">{SITE_CONFIG.book.author}</p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#B9AC9C]">
              {SITE_CONFIG.book.subtitle}
            </p>
          </div>

          {/* Informações comerciais */}
          <div className="md:col-span-4 text-xs leading-relaxed text-[#B9AC9C] space-y-1.5">
            <p className="font-semibold tracking-[0.14em] uppercase text-[#EAE0D2]">
              Informações comerciais
            </p>
            <p className="tabular-nums">
              Valor promocional: De {SITE_CONFIG.commerce.originalPriceFormatted} por{' '}
              {SITE_CONFIG.commerce.priceFormatted}
            </p>
            <p>Pagamento: {SITE_CONFIG.commerce.paymentMethods.join(', ')}</p>
            <p>Prazo de entrega: {SITE_CONFIG.commerce.deliveryTimeframe}</p>
          </div>

          {/* Atendimento e navegação */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end gap-3">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#C89B54]/40 px-4 py-2 text-xs font-medium text-[#FBF7F0] transition-colors hover:border-[#C89B54] hover:bg-[#2B1911] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B54]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C89B54]" aria-hidden="true" />
                <span>Atendimento pelo WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenModal('whatsapp')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#C89B54]/40 px-4 py-2 text-xs font-medium text-[#FBF7F0] transition-colors hover:border-[#C89B54] hover:bg-[#2B1911] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B54]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C89B54]" aria-hidden="true" />
                <span>Atendimento pelo WhatsApp</span>
              </button>
            )}

            <nav aria-label="Links do rodapé" className="flex flex-wrap gap-4 text-xs text-[#B9AC9C]">
              <a href="#livro-3d" className="hover:text-[#FBF7F0] transition-colors">
                O Livro
              </a>
              <a href="#temas" className="hover:text-[#FBF7F0] transition-colors">
                Temas
              </a>
              <a href="#autora" className="hover:text-[#FBF7F0] transition-colors">
                Autora
              </a>
              <a href="#compra" className="hover:text-[#FBF7F0] transition-colors">
                Comprar
              </a>
              <a href="#duvidas" className="hover:text-[#FBF7F0] transition-colors">
                Dúvidas
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-[#3B2318] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9C8F80]">
          <p>© O Toque da Verdade — Simoney Santos Rocha. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
