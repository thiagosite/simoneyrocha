export interface TestimonialItem {
  id: string;
  name: string;
  context?: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Configuração centralizada do livro, mídia oficial e dados comerciais.
 */
export const SITE_CONFIG = {
  book: {
    title: 'O Toque da Verdade',
    subtitle: 'O processo que atravessa a dor, cura a alma e revela o propósito.',
    author: 'Simoney Santos Rocha',
  },

  media: {
    bookCoverUrl: '/assets/aistudio/f7600a62-cf8c-43ed-a8ca-1e4e454d27a3_d90fcca2.jpeg',
    authorPhotoUrl: '/assets/cutouts/simoney_topo.png',
    authorSecondaryPhotoUrl: '/assets/cutouts/simoney_sobre.png',
  },

  commerce: {
    originalPriceFormatted: 'R$ 80,00',
    priceFormatted: 'R$ 65,50',
    urgencyNote: '*Restam apenas 100 unidades disponíveis só hoje.',
    paymentMethods: ['Cartão de crédito', 'Cartão de débito', 'Pix'] as const,
    deliveryTimeframe: 'Até 10 dias úteis',

    /**
     * Link oficial de checkout para compra direta.
     * Enquanto vazio, o botão exibe as orientações oficiais de aquisição.
     */
    checkoutUrl: '',

    /**
     * Link oficial do WhatsApp de vendas (ex: 'https://wa.me/5511999999999?text=...')
     */
    whatsappUrl: '',
  },

  /**
   * Depoimentos reais de leitoras.
   * Mantenha vazio até que haja avaliações reais autorizadas para exibição.
   */
  testimonials: [] as TestimonialItem[],

  faq: [
    {
      id: 'sobre-o-livro',
      question: '1. Sobre o que é o livro O Toque da Verdade?',
      answer:
        'O livro propõe uma jornada de fé, autoconhecimento e reflexão interior. Aborda temas como dor, emoções, identidade, espiritualidade e propósito, convidando o leitor a olhar para sua própria história com mais consciência e significado.',
    },
    {
      id: 'para-quem',
      question: '2. Para quem este livro é indicado?',
      answer:
        'É especialmente indicado para mulheres que desejam fortalecer sua fé, compreender melhor suas emoções, refletir sobre suas experiências e encontrar novos significados para sua caminhada.',
    },
    {
      id: 'quem-e-autora',
      question: '3. Quem é Simoney Santos Rocha?',
      answer:
        'Simoney Santos Rocha é psicanalista clínica com base cristã, teóloga, escritora e palestrante. Atualmente, é pós-graduanda em Neurociência, Trauma e Saúde Mental e em Psicoterapia Integrativa Cristã.',
    },
    {
      id: 'formato-livro',
      question: '4. O livro é físico ou digital?',
      answer:
        'A disponibilidade do formato de comercialização vigente é confirmada diretamente no link oficial de checkout ou pelo WhatsApp de atendimento antes da conclusão do pedido.',
    },
    {
      id: 'valor',
      question: '5. Qual é o valor do livro?',
      answer: 'Nesta oferta especial, o valor do exemplar é de R$ 65,50 (de R$ 80,00 por R$ 65,50).',
    },
    {
      id: 'formas-pagamento',
      question: '6. Quais são as formas de pagamento?',
      answer: 'O pagamento pode ser realizado por cartão de crédito, cartão de débito ou Pix.',
    },
    {
      id: 'prazo-entrega',
      question: '7. Qual é o prazo de entrega?',
      answer:
        'O prazo informado é de até 10 dias úteis. Para confirmar detalhes específicos de entrega e frete, entre em contato pelo WhatsApp.',
    },
    {
      id: 'como-comprar',
      question: '8. Como posso comprar meu exemplar?',
      answer:
        'Clique no botão "ÚLTIMAS UNIDADES" ou "Comprar meu exemplar" para acessar o checkout, quando disponibilizado. Caso tenha dúvidas, você também poderá entrar em contato pelo WhatsApp.',
    },
    {
      id: 'conhecimento-previo',
      question: '9. Preciso ter conhecimento em psicologia ou teologia para ler o livro?',
      answer:
        'Não é necessário conhecimento técnico para acompanhar as reflexões propostas. A leitura é apresentada de maneira acolhedora e acessível.',
    },
    {
      id: 'acompanhamento-profissional',
      question: '10. O livro substitui acompanhamento psicológico ou médico?',
      answer:
        'Não. O livro é uma obra de reflexão e espiritualidade. Não substitui acompanhamento psicológico, psiquiátrico, médico ou qualquer outro cuidado profissional quando necessário.',
    },
    {
      id: 'presentear',
      question: '11. Posso comprar o livro para presentear alguém?',
      answer:
        'Sim. É uma opção de presente para alguém que aprecia leituras sobre fé, autoconhecimento e propósito.',
    },
    {
      id: 'outras-duvidas',
      question: '12. Como posso tirar outras dúvidas?',
      answer:
        'Você pode entrar em contato pelo WhatsApp para obter informações sobre a compra e a entrega do livro.',
    },
  ] as FaqItem[],
} as const;
