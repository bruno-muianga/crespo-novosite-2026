import { useState, useEffect } from "react";
import LogoSVG from "./LogoSVG";
import WhatsAppIcon from "./WhatsAppIcon";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const links = [
    { label: "Início", shortLabel: "Início", href: "#inicio" },
    { label: "Eventos Passados", shortLabel: "Galeria", href: "#galeria" },
    { label: "Sobre o Salão", shortLabel: "Sobre o Salão", href: "#sobre-salao" },
    { label: "Casos reais", shortLabel: "Casos Reais", href: "#depoimentos" },
    { label: "Porquê Escolher Crespo Cresce", shortLabel: "Porquê Escolher", href: "#porque" },
    { label: "Contactos do Crespo Cresce", shortLabel: "Contactos", href: "#contacto" },
  ];

  const whatsappMatolaLink =
    "https://wa.me/258853710487?text=Olá!%20Gostaria%20de%20agendar%20no%20Crespo%20Cresce";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md border-b border-border shadow-sm py-1.5"
          : "bg-[#eef2e9]/70 backdrop-blur-sm py-2"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 sm:h-18 gap-4">
        
        {/* Logo */}
        <a
          href="#inicio"
          className="flex-shrink-0 transition-transform duration-200 hover:scale-[1.02] flex items-center pr-2"
          aria-label="Crespo Cresce — Página Inicial"
        >
          <LogoSVG size="small" />
        </a>

        {/* Desktop Navigation Pills */}
        <nav className="hidden xl:flex items-center justify-center gap-1.5 2xl:gap-3 flex-1 mx-2 2xl:mx-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-body text-xs 2xl:text-[13px] font-medium tracking-wide whitespace-nowrap px-3.5 py-2 rounded-full transition-all duration-200 text-[#1c3a27]/85 hover:text-[#1c3a27] hover:bg-[#1c3a27]/10"
            >
              <span className="hidden 2xl:inline">{l.label}</span>
              <span className="2xl:hidden">{l.shortLabel}</span>
            </a>
          ))}
        </nav>

        {/* Desktop Main CTA Button */}
        <div className="hidden xl:flex items-center flex-shrink-0 pl-2">
          <a
            href={whatsappMatolaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1c3a27] hover:bg-[#142b1c] text-white px-5 py-2.5 rounded-full text-xs 2xl:text-sm font-semibold font-body shadow-sm hover:shadow-md transition-all active:scale-95 whitespace-nowrap flex-shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
            <span>Agendar no WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="xl:hidden p-2 -mr-1.5 rounded-xl transition-colors text-[#1c3a27] hover:bg-[#1c3a27]/10"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-card/95 backdrop-blur-xl border-t border-border px-6 py-5 space-y-2 animate-in slide-in-from-top-2 duration-200 shadow-2xl">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block font-body text-sm font-medium text-foreground py-2.5 border-b border-border/40 last:border-0 hover:text-brand-green transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href={whatsappMatolaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#1c3a27] hover:bg-[#142b1c] text-white px-5 py-3 rounded-full text-sm font-semibold font-body justify-center shadow-md transition-all active:scale-95"
              onClick={() => setMobileOpen(false)}
            >
              <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
              <span>Agendar no WhatsApp (Matola: 853710487)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
