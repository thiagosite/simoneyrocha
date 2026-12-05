import { useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface AcquisitionModalProps {
  open: boolean;
  intent: 'checkout' | 'whatsapp';
  onClose: () => void;
}

export function AcquisitionModal({ open, intent, onClose }: AcquisitionModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const hasWhatsapp = Boolean(SITE_CONFIG.commerce.whatsappUrl.trim());
  const hasCheckout = Boolean(SITE_CONFIG.commerce.checkoutUrl.trim());

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-aquisicao-titulo"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#23150F]/65 px-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-sm border border-[#DDD0BE] bg-[#FBF7F0] p-7 sm:p-9 text-[#261913] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#4E3B31] transition-colors hover:bg-[#EAE0D2] hover:text-[#261913] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87B36]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#A87B36]">
          Atendimento ao leitor
        </p>

        <h3
          id="modal-aquisicao-titulo"
          className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#261913]"
        >
          {intent === 'whatsapp'
            ? 'Atendimento oficial pelo WhatsApp'
            : 'Aquisição do exemplar'}
        </h3>

        <p className="mt-4 text-[15px] leading-relaxed text-[#4E3B31]">
          {intent === 'whatsapp'
            ? 'O link oficial do WhatsApp de atendimento ainda não foi vinculado nesta edição da página. Assim que o número oficial for informado, este botão abrirá a conversa diretamente.'
            : 'O link oficial de checkout ainda não foi vinculado nesta edição da página. Assim que o endereço de pagamento for configurado, este botão direcionará diretamente para a finalização da compra.'}
        </p>

        <div className="mt-6 border-y border-[#DDD0BE] py-4 text-sm text-[#4E3B31] space-y-1.5">
          <p className="font-semibold text-[#261913]">
            {SITE_CONFIG.book.title} — {SITE_CONFIG.book.author}
          </p>
          <p className="tabular-nums">
            Valor:{' '}
            <span className="text-xs line-through text-[#7A6658] mr-1.5">
              De {SITE_CONFIG.commerce.originalPriceFormatted}
            </span>
            <span className="font-semibold text-[#261913]">
              por {SITE_CONFIG.commerce.priceFormatted}
            </span>
          </p>
          <p>Formas de pagamento: {SITE_CONFIG.commerce.paymentMethods.join(', ')}</p>
          <p>Prazo de entrega informado: {SITE_CONFIG.commerce.deliveryTimeframe}</p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          {hasCheckout && (
            <a
              href={SITE_CONFIG.commerce.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm bg-[#3B2318] px-5 py-2.5 text-sm font-semibold text-[#FBF7F0] transition-colors hover:bg-[#23150F]"
            >
              Ir para o checkout
            </a>
          )}

          {hasWhatsapp && (
            <a
              href={SITE_CONFIG.commerce.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm border border-[#3B2318]/30 px-5 py-2.5 text-sm font-medium text-[#261913] transition-colors hover:bg-[#F3ECE1]"
            >
              <MessageCircle className="h-4 w-4 text-[#8C6429]" aria-hidden="true" />
              <span>Abrir WhatsApp</span>
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#DDD0BE] bg-[#F3ECE1] px-6 py-2.5 text-sm font-medium text-[#261913] transition-colors hover:bg-[#EAE0D2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87B36]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
