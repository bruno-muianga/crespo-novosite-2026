import { MapPin, ArrowDown, Sparkles, Microscope, Leaf, ShieldCheck } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import fotoPrincipal from "../assets/depoimento-transformacao.jpg";
import fotoCrescimento from "../assets/depoimento-crescimento.jpg";
import fotoInfantil from "../assets/depoimento-crianca.jpg";

const Hero = () => {
  const whatsappMatolaLink =
    "https://wa.me/258853710487?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20capilar%20no%20Crespo%20Cresce";

  return (
    <section
      id="inicio"
      className="relative flex flex-col justify-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:min-h-[100svh] lg:py-24 px-4 sm:px-6 lg:px-8"
      style={{
        background:
          "radial-gradient(ellipse 95% 75% at 60% 15%, #103822 0%, #07190f 65%, #040d08 100%)",
      }}
    >
      {/* Ambient gold & green glows */}
      <div className="absolute top-16 right-1/4 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-brand-gold/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] bg-brand-green/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          
          {/* TEXT & ACTIONS COLUMN (Left on Desktop, Top on Mobile) */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 backdrop-blur-md mb-4 sm:mb-6">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
              <span className="text-[10px] sm:text-xs font-body font-bold text-brand-gold tracking-[0.18em] uppercase">
                Natural Luxury African • Terapia Capilar
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-[34px] sm:text-5xl xl:text-[60px] font-bold text-white leading-[1.1] tracking-tight mb-4 sm:mb-5 max-w-xl">
              Ciência, Raiz e Poder para o Seu{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-[#f2d680] to-brand-gold italic font-semibold">
                Cabelo Crespo.
              </span>
            </h1>

            {/* Concise Value Proposition */}
            <p className="font-body text-sm sm:text-base text-brand-cream/80 max-w-lg leading-relaxed mb-6 sm:mb-8">
              Centro especializado em terapia capilar em Moçambique: crescimento saudável, recuperação de queda, controle de caspa e estilos protetores sem danos.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-6 sm:mb-8">
              <a
                href={whatsappMatolaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full font-body font-bold text-brand-black text-sm bg-gradient-to-r from-brand-gold via-[#e8c66a] to-brand-gold hover:brightness-105 shadow-[0_10px_30px_rgba(212,175,55,0.28)] active:scale-95 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                Agendar Avaliação Capilar
              </a>
              <a
                href="#sobre-salao"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full font-body font-medium text-brand-cream hover:text-white border border-white/15 hover:border-brand-gold/40 hover:bg-white/5 text-sm transition-all active:scale-95"
              >
                Conhecer o Salão ↓
              </a>
            </div>

            {/* Clean Single-Row Locations Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5 text-[11px] sm:text-xs font-body text-brand-cream/70">
              <span className="inline-flex items-center gap-1 font-semibold text-brand-gold">
                <MapPin className="w-3.5 h-3.5" />
                Matola (Sede)
              </span>
              <span className="text-white/25">•</span>
              <span>Maputo Cidade</span>
              <span className="text-white/25">•</span>
              <span>Sommershield</span>
            </div>
          </div>

          {/* VISUAL SHOWCASE COLUMN (Right on Desktop, Clean Stacked Gallery on Mobile) */}
          <div className="lg:col-span-6 w-full max-w-xl mx-auto lg:max-w-none">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              
              {/* Featured Main Card (Full width on mobile, 7 cols on sm+) */}
              <div className="col-span-12 sm:col-span-7 relative group rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-gold/30 shadow-2xl aspect-[16/10] sm:aspect-[3/4] bg-black/40">
                <img
                  src={fotoPrincipal}
                  alt="Transformação e brilho natural no Crespo Cresce"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="inline-block text-[10px] font-body font-bold uppercase tracking-widest text-brand-gold mb-0.5">
                      Terapia Capilar
                    </span>
                    <p className="font-display text-base sm:text-lg font-bold text-white leading-tight">
                      Vitalidade & Textura Natural
                    </p>
                  </div>
                </div>
              </div>

              {/* 2 Symmetrical Secondary Cards (Side-by-side on mobile, stacked on sm+) */}
              <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-4">
                
                <div className="relative group rounded-2xl overflow-hidden border border-white/15 shadow-xl aspect-[4/3] sm:aspect-auto sm:flex-1 bg-black/40">
                  <img
                    src={fotoCrescimento}
                    alt="Evolução e crescimento capilar acompanhado"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <span className="block text-[11px] sm:text-xs font-body font-semibold text-white">
                      Crescimento Real
                    </span>
                  </div>
                </div>

                <div className="relative group rounded-2xl overflow-hidden border border-white/15 shadow-xl aspect-[4/3] sm:aspect-auto sm:flex-1 bg-black/40">
                  <img
                    src={fotoInfantil}
                    alt="Cuidado infantil delicado no Crespo Cresce"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <span className="block text-[11px] sm:text-xs font-body font-semibold text-white">
                      Cuidado Infantil
                    </span>
                  </div>
                </div>

              </div>

              {/* Unified Minimalist Trust Bar */}
              <div className="col-span-12 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md px-3 py-3 sm:px-5 sm:py-3.5 grid grid-cols-3 divide-x divide-white/10 text-center">
                <div className="px-1.5 flex flex-col items-center justify-center">
                  <div className="flex items-center gap-1.5 text-brand-gold mb-0.5">
                    <Microscope className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="text-[11px] sm:text-xs font-body font-bold text-white">Tricoscopia</span>
                  </div>
                  <span className="text-[10px] font-body text-brand-cream/60">Diagnóstico Real</span>
                </div>

                <div className="px-1.5 flex flex-col items-center justify-center">
                  <div className="flex items-center gap-1.5 text-brand-gold mb-0.5">
                    <Leaf className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="text-[11px] sm:text-xs font-body font-bold text-white">100% Natural</span>
                  </div>
                  <span className="text-[10px] font-body text-brand-cream/60">Sem Químicas</span>
                </div>

                <div className="px-1.5 flex flex-col items-center justify-center">
                  <div className="flex items-center gap-1.5 text-brand-gold mb-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="text-[11px] sm:text-xs font-body font-bold text-white">+1.500</span>
                  </div>
                  <span className="text-[10px] font-body text-brand-cream/60">Clientes Felizes</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Subtle Scroll Hint (Desktop only to keep mobile compact) */}
        <div className="hidden lg:flex mt-12 justify-center">
          <a
            href="#galeria"
            className="text-brand-cream/40 hover:text-brand-gold transition-colors flex flex-col items-center gap-1 text-[11px] font-body"
            aria-label="Explorar o site"
          >
            <span>Explorar</span>
            <ArrowDown className="w-4 h-4 animate-bounce-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
