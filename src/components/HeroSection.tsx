import { useState, useEffect } from "react";
import { MapPin, ArrowDown, ZoomIn, X, Calendar, Sparkles, Gift } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import eventoBanner from "../assets/evento-crianca-crespa.jpg";

const Hero = () => {
  const [zoomOpen, setZoomOpen] = useState(false);

  const whatsappEventoLink =
    "https://wa.me/258844631159?text=Olá!%20Quero%20fazer%20reserva%20para%20o%20Evento%20Criança%20Crespa%20no%20Crespo%20Cresce";

  // Close zoom modal with Escape key
  useEffect(() => {
    if (!zoomOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomOpen]);

  return (
    <section
      id="evento"
      className="relative min-h-[92vh] flex items-center justify-center pt-20 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 100% 80% at 50% 10%, #0d2e1c 0%, #07190f 100%)",
      }}
    >
      {/* Delicate ambient gold aura */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-4xl h-[400px] bg-brand-gold/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        
        {/* MOBILE HEADER (Only visible on small screens to give instant context) */}
        <div className="lg:hidden text-center mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-gold/15 border border-brand-gold/30 backdrop-blur-md mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
            <span className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-[0.2em]">
              2ª Edição Oficial
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
            Evento Criança Crespa
          </h1>
          <p className="font-body text-xs text-brand-cream/80 mt-1">
            28 de Novembro · 10H · Sommershield (Edifício Kosmoz)
          </p>
        </div>

        {/* MAIN EDITORIAL GRID: Flyer on the left (or top), Info on the right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* FLYER SHOWCASE COLUMN (7 cols on lg) - Maximum Visibility */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="w-full relative group">
              {/* Outer Glow & Precision Frame */}
              <div className="relative rounded-2xl sm:rounded-3xl p-1 sm:p-2 bg-gradient-to-b from-brand-gold/50 via-brand-gold/15 to-brand-gold/40 shadow-[0_25px_90px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-500 hover:shadow-[0_30px_100px_rgba(212,175,55,0.3)]">
                <div
                  onClick={() => setZoomOpen(true)}
                  className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-black/80 cursor-pointer"
                >
                  <img
                    src={eventoBanner}
                    alt="Cartaz Oficial da 2ª Edição do Evento Criança Crespa — Crespo Cresce"
                    className="w-full h-auto object-contain block mx-auto transition-transform duration-700 group-hover:scale-[1.01]"
                    loading="eager"
                  />

                  {/* Sleek Floating Zoom Pill */}
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setZoomOpen(true);
                      }}
                      className="bg-brand-black/85 hover:bg-brand-black text-brand-gold border border-brand-gold/40 text-[10px] sm:text-xs font-body font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-xl backdrop-blur-md active:scale-95 transition-all"
                      aria-label="Ampliar flyer em tela cheia"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Ver em Ecrã Inteiro</span>
                    </button>
                  </div>

                  {/* Desktop Hover Hint */}
                  <div className="hidden sm:flex absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-end justify-center pb-6">
                    <span className="inline-flex items-center gap-2 bg-brand-gold text-brand-black text-xs font-bold font-body px-5 py-2.5 rounded-full shadow-2xl">
                      <ZoomIn className="w-4 h-4" />
                      Clique para Ampliar em Alta Resolução
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action below Flyer for Mobile */}
            <div className="lg:hidden w-full mt-4 flex flex-col gap-2.5">
              <a
                href={whatsappEventoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-body font-bold text-brand-black text-sm bg-gradient-to-r from-brand-gold via-[#e8c66a] to-brand-gold shadow-lg active:scale-95 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
                Reservar Vaga no WhatsApp (844631159)
              </a>
              <a
                href="#galeria"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full font-body font-medium text-brand-cream/80 border border-white/15 text-xs hover:bg-white/5 transition-all"
              >
                Ver Fotos da 1ª Edição ↓
              </a>
            </div>
          </div>

          {/* EDITORIAL CONTEXT COLUMN (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col text-left">
            
            {/* Desktop Brand Eyebrow */}
            <div className="hidden lg:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 backdrop-blur-md mb-4 w-fit">
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
              <span className="text-xs font-body font-bold text-brand-gold uppercase tracking-[0.2em]">
                Grande Destaque • 2ª Edição
              </span>
            </div>

            <h1 className="hidden lg:block font-display text-4xl xl:text-5xl font-bold text-white leading-[1.15] mb-4">
              Evento Criança Crespa
            </h1>

            <p className="font-body text-sm sm:text-base text-brand-cream/85 leading-relaxed mb-6">
              Um dia memorável de valorização, aprendizado prático e celebração do cabelo crespo infantil. Aprenda técnicas reais de desembaraço sem dor, hidratação e cuidados diários com especialistas.
            </p>

            {/* Key Event Perks in 3 Minimalist Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 mb-6">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="w-8 h-8 rounded-lg bg-brand-gold/15 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-brand-gold" />
                </div>
                <div>
                  <span className="block text-[10px] font-body text-brand-cream/60 uppercase tracking-wider">Data & Horário</span>
                  <span className="text-xs sm:text-sm font-body font-bold text-white">28 de Novembro · 10H</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="w-8 h-8 rounded-lg bg-brand-gold/15 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-brand-gold" />
                </div>
                <div>
                  <span className="block text-[10px] font-body text-brand-cream/60 uppercase tracking-wider">Local do Evento</span>
                  <span className="text-xs sm:text-sm font-body font-bold text-white">Sommershield (Kosmoz)</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <div className="w-8 h-8 rounded-lg bg-brand-gold/15 flex items-center justify-center flex-shrink-0">
                  <Gift className="w-4 h-4 text-brand-gold" />
                </div>
                <div>
                  <span className="block text-[10px] font-body text-brand-cream/60 uppercase tracking-wider">Benefícios Inclusos</span>
                  <span className="text-xs sm:text-sm font-body font-bold text-white">Kit Natural + Lanche</span>
                </div>
              </div>
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex flex-col gap-3 mb-8">
              <a
                href={whatsappEventoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-body font-bold text-brand-black text-sm bg-gradient-to-r from-brand-gold via-[#e8c66a] to-brand-gold hover:brightness-105 shadow-[0_10px_35px_rgba(212,175,55,0.35)] active:scale-95 transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
                Reservar Vaga no WhatsApp (844631159)
              </a>
              <a
                href="#galeria"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-body font-medium text-brand-cream/90 hover:text-white border border-white/15 hover:border-brand-gold/40 hover:bg-white/5 text-xs transition-all"
              >
                Ver Fotos da 1ª Edição ↓
              </a>
            </div>

            {/* Minimalist Centro de Terapia Capilar Summary */}
            <div className="pt-6 border-t border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-body font-bold text-brand-gold tracking-[0.15em] uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-brand-gold" />
                  Centro de Terapia Capilar
                </span>
                <a
                  href="#sobre-salao"
                  className="text-xs font-body text-brand-cream/70 hover:text-brand-gold transition-colors font-medium"
                >
                  Saber Mais →
                </a>
              </div>
              <p className="font-body text-xs text-brand-cream/70 leading-relaxed mb-3">
                Especializado no cuidado do cabelo crespo, tratamento para crescimento capilar, recuperação de queda e controle de caspa.
              </p>

              {/* As 3 Unidades */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-body">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-brand-cream/80 text-[11px]">
                  <MapPin className="w-3 h-3 text-brand-gold" /> Sommershield
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-brand-cream/80 text-[11px]">
                  <MapPin className="w-3 h-3 text-brand-gold" /> Maputo Cidade
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-gold/15 border border-brand-gold/30 text-brand-gold text-[11px] font-semibold">
                  <MapPin className="w-3 h-3 text-brand-gold" /> Matola (Sede)
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Scroll down subtle hint */}
        <div className="mt-12 flex justify-center">
          <a
            href="#galeria"
            className="text-brand-cream/40 hover:text-brand-gold transition-colors flex flex-col items-center gap-1 text-[11px] font-body"
            aria-label="Rolar para a galeria da 1ª edição"
          >
            <span>Conheça a 1ª Edição</span>
            <ArrowDown className="w-4 h-4 animate-bounce-arrow" />
          </a>
        </div>

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setZoomOpen(false)}
        >
          {/* Top Bar with Close Button */}
          <div className="absolute top-4 inset-x-4 sm:inset-x-8 flex items-center justify-between text-white z-30">
            <span className="text-xs sm:text-sm font-body text-brand-gold font-bold bg-black/60 px-3.5 py-1.5 rounded-full border border-brand-gold/30">
              Cartaz Oficial • 2ª Edição
            </span>
            <button
              onClick={() => setZoomOpen(false)}
              aria-label="Fechar ampliação"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Fullscreen Flyer Container */}
          <div
            className="relative max-w-5xl max-h-[82vh] w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={eventoBanner}
              alt="2ª Edição Evento Criança Crespa — Detalhes Completos"
              className="max-h-[75vh] sm:max-h-[80vh] max-w-full w-auto h-auto object-contain rounded-xl sm:rounded-2xl shadow-2xl border border-brand-gold/30"
            />

            {/* Direct WhatsApp Action inside the Zoom Modal */}
            <div className="mt-4 flex justify-center w-full px-2">
              <a
                href={whatsappEventoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-black px-6 py-3 rounded-full font-body font-bold text-xs sm:text-sm shadow-xl hover:brightness-110 active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Garantir Vaga no WhatsApp (844631159)
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
