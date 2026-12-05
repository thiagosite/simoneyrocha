import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#DDD0BE] bg-[#FBF7F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8 lg:px-12">
        {/* Zona 1: Wordmark em linha única */}
        <a
          href="#inicio"
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#261913] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87B36]"
        >
          {SITE_CONFIG.book.title}
        </a>

        {/* Zona 2: Links de navegação concisos em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4E3B31]"
        >
          <a
            href="#livro-3d"
            className="relative py-1 transition-colors duration-200 hover:text-[#261913] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#A87B36] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87B36]"
          >
            O Livro
          </a>
          <a
            href="#temas"
            className="relative py-1 transition-colors duration-200 hover:text-[#261913] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#A87B36] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87B36]"
          >
            Temas
          </a>
          <a
            href="#autora"
            className="relative py-1 transition-colors duration-200 hover:text-[#261913] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#A87B36] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87B36]"
          >
            Autora
          </a>
          <a
            href="#duvidas"
            className="relative py-1 transition-colors duration-200 hover:text-[#261913] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#A87B36] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87B36]"
          >
            Dúvidas
          </a>
        </nav>

        {/* Zona 3: 1 ação principal */}
        <div className="shrink-0">
          <a
            href="#compra"
            className="inline-flex items-center gap-2 rounded-sm bg-[#3B2318] px-4 py-2 text-xs sm:text-[13px] font-semibold text-[#FBF7F0] transition-colors duration-200 hover:bg-[#23150F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87B36]"
          >
            <span>Garantir exemplar</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#C89B54]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
