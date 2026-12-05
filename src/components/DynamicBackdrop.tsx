import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * Fundo dinâmico e luminoso do topo (Hero), projetado para destacar
 * o recorte PNG transparente da autora com profundidade e movimento contínuo.
 */
export function HeroDynamicBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base gradiente profunda e quente */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2B1810] via-[#1E100B] to-[#130A07]" />

      {/* Feixe diagonal suave de iluminação editorial */}
      <div className="absolute -top-1/3 left-[10%] h-[150%] w-[52%] rotate-12 bg-gradient-to-b from-[#C89B54]/10 via-[#8C5A34]/6 to-transparent blur-3xl" />

      {!prefersReducedMotion ? (
        <>
          {/* Halo dourado pulsante e flutuante atrás da silhueta da autora à direita */}
          <motion.div
            animate={{
              x: [0, -24, 14, 0],
              y: [0, -18, 16, 0],
              scale: [1, 1.07, 0.96, 1],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-[6%] right-[2%] sm:right-[8%] h-[440px] w-[440px] rounded-full bg-radial from-[#C89B54]/24 via-[#7A472D]/16 to-transparent blur-3xl will-change-transform"
          />

          {/* Segundo brilho âmbar dinâmico atrás do título à esquerda */}
          <motion.div
            animate={{
              x: [0, 34, -22, 0],
              y: [0, 24, -20, 0],
              scale: [1, 0.94, 1.08, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -bottom-24 left-[6%] h-[480px] w-[480px] rounded-full bg-radial from-[#D5AA62]/18 via-[#663A24]/14 to-transparent blur-3xl will-change-transform"
          />

          {/* Anéis concêntricos dourados girando atrás da composição à direita */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 85, repeat: Infinity, ease: 'linear' }}
            className="absolute -right-24 top-1/2 h-[620px] w-[620px] -translate-y-1/2 rounded-full border border-[#C89B54]/14"
          >
            <div className="absolute inset-10 rounded-full border border-dashed border-[#C89B54]/10" />
          </motion.div>
        </>
      ) : (
        <div className="absolute top-[8%] right-[8%] h-[420px] w-[420px] rounded-full bg-radial from-[#C89B54]/20 to-transparent blur-3xl" />
      )}
    </div>
  );
}

/**
 * Fundo dinâmico contínuo ao longo do corpo claro do site,
 * reagindo à rolagem com órbitas suaves de luz e geometria sutil.
 */
export function PageScrollBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const yOrbOne = useTransform(scrollYProgress, [0, 1], ['-8%', '46%']);
  const yOrbTwo = useTransform(scrollYProgress, [0, 1], ['38%', '-18%']);
  const yOrbThree = useTransform(scrollYProgress, [0, 1], ['10%', '60%']);
  const rotateRing = useTransform(scrollYProgress, [0, 1], [0, 110]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Brilho dourado superior direito */}
      <motion.div
        style={{ y: yOrbOne }}
        animate={{
          x: [0, 32, -20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[10%] -right-32 h-[540px] w-[540px] rounded-full bg-radial from-[#C89B54]/18 via-[#E7D4B6]/20 to-transparent blur-3xl will-change-transform"
      />

      {/* Brilho quente central esquerdo */}
      <motion.div
        style={{ y: yOrbTwo }}
        animate={{
          x: [0, -28, 22, 0],
          scale: [1, 0.95, 1.07, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[42%] -left-36 h-[580px] w-[580px] rounded-full bg-radial from-[#A87B36]/15 via-[#DEC9AA]/18 to-transparent blur-3xl will-change-transform"
      />

      {/* Brilho sutil inferior */}
      <motion.div
        style={{ y: yOrbThree }}
        animate={{
          x: [0, 20, -18, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[22%] left-[36%] h-[420px] w-[420px] rounded-full bg-radial from-[#D8B478]/14 to-transparent blur-3xl will-change-transform"
      />

      {/* Círculo arquitetônico dinâmico controlado pelo scroll */}
      <motion.div
        style={{ rotate: rotateRing }}
        className="absolute top-[26%] left-1/2 h-[860px] w-[860px] -translate-x-1/2 rounded-full border border-dashed border-[#C89B54]/14 will-change-transform"
      />
    </div>
  );
}
