import { ArrowDown, MapPin, Sparkles, Microscope } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import modeloHero from "../assets/hero-modelo.png";

const Hero = () => {
  const whatsappMatolaLink =
    "https://wa.me/258853710487?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20capilar%20no%20Crespo%20Cresce";

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-8 sm:pb-12 px-4 sm:px-8"
      style={{
        background:
          "linear-gradient(145deg, #f2f5ee 0%, #e4ecdd 50%, #d8e4cf 100%)",
      }}
    >
      {/* Subtle botanical diagonal light rays (inspired by editorial reference) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          background:
            "radial-gradient(circle at 80% 18%, rgba(255,255,255,0.85) 0%, transparent 48%), linear-gradient(125deg, transparent 35%, rgba(28,58,39,0.04) 52%, transparent 68%)",
        }}
      />

      {/* MAIN EDITORIAL CANVAS */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex flex-col justify-between">
        
        {/* Top subtle eyebrow */}
        <div className="flex justify-center pt-2 sm:pt-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1c3a27]/8 border border-[#1c3a27]/15">
            <Sparkles className="w-3 h-3 text-[#1c3a27]" />
            <span className="text-[10px] sm:text-xs font-body font-semibold text-[#1c3a27] tracking-[0.2em] uppercase">
              Crespo Cresce • Terapia Capilar
            </span>
          </div>
        </div>

        {/* CENTERPIECE: Giant Serif Typography BEHIND Cutout Portrait */}
        <div className="relative flex-1 flex items-end justify-center min-h-[340px] sm:min-h-[460px] lg:min-h-[540px] mt-2 sm:mt-0">
          
          {/* Giant Background Brand Typography */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[8%] sm:top-[6%] lg:top-[4%] flex justify-center items-center pointer-events-none select-none z-10 overflow-hidden"
          >
            <h1 className="font-display font-bold tracking-[0.04em] uppercase leading-none text-[18.5vw] sm:text-[16vw] lg:text-[14vw] xl:text-[190px] bg-gradient-to-b from-[#1c3a27] via-[#2b543a]/75 to-transparent bg-clip-text text-transparent">
              CRESPO
            </h1>
          </div>

          {/* Model Cutout Portrait in Front of Typography */}
          <div className="relative z-20 flex justify-center items-end w-full max-w-[330px] sm:max-w-[430px] lg:max-w-[490px] mx-auto">
            <img
              src={modeloHero}
              alt="Crespo Cresce — Cabelo Crespo Saudável e Natural"
              className="w-full h-auto max-h-[50vh] sm:max-h-[62vh] lg:max-h-[72vh] object-contain object-bottom drop-shadow-[0_20px_35px_rgba(28,58,39,0.18)]"
              loading="eager"
            />
            {/* Soft bottom fade blending portrait seamlessly into background */}
            <div
              className="absolute inset-x-0 bottom-0 h-20 sm:h-28 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, #dde7d5 5%, rgba(221,231,213,0.7) 45%, transparent 100%)",
              }}
            />
          </div>

        </div>

        {/* BOTTOM EDITORIAL BAR (Responsive: Stacked cleanly on Mobile, 3-zone on Desktop) */}
        <div className="relative z-30 -mt-6 sm:-mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
          
          {/* BOTTOM-LEFT: Short Editorial Copy & Primary Pill CTA */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left order-1">
            <p className="font-body text-xs sm:text-sm text-[#1c3a27]/85 leading-relaxed max-w-xs sm:max-w-sm mb-4 font-medium">
              Cuidado científico e natural para o seu cabelo crespo. Tratamos crescimento, queda e caspa com respeito à sua raiz.
            </p>
            <a
              href={whatsappMatolaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#1c3a27] hover:bg-[#142b1c] text-white px-7 py-3.5 rounded-full font-body font-semibold text-xs sm:text-sm shadow-lg hover:shadow-xl transition-all active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4 flex-shrink-0" />
              Agendar Avaliação
            </a>
          </div>

          {/* BOTTOM-CENTER: Subtle Scroll Prompt (Desktop) */}
          <div className="hidden lg:flex lg:col-span-4 justify-center pb-2 order-2">
            <a
              href="#sobre-salao"
              className="inline-flex flex-col items-center gap-1 text-[#1c3a27]/75 hover:text-[#1c3a27] transition-colors font-display text-base font-semibold tracking-wide"
            >
              <span>Explorar o Salão</span>
              <ArrowDown className="w-4 h-4 animate-bounce-arrow" />
            </a>
          </div>

          {/* BOTTOM-RIGHT: Floating Boutique Feature Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end order-3">
            <a
              href="#sobre-salao"
              className="w-full max-w-sm lg:max-w-[320px] bg-white/85 hover:bg-white backdrop-blur-md rounded-2xl p-4 border border-[#1c3a27]/10 shadow-[0_12px_35px_rgba(28,58,39,0.1)] transition-all duration-300 hover:-translate-y-1 flex items-center gap-3.5 text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-[#eef2e9] border border-[#1c3a27]/10 flex items-center justify-center flex-shrink-0">
                <Microscope className="w-5 h-5 text-[#1c3a27]" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block font-body font-bold text-xs sm:text-sm text-[#1c3a27] truncate">
                  Centro de Terapia Capilar
                </span>
                <span className="block font-body text-[11px] text-[#1c3a27]/70 truncate mb-1">
                  Tricoscopia & Protocolos Naturais
                </span>
                <div className="flex items-center gap-1 text-[10px] font-body font-semibold text-brand-gold-dark text-[#8c6b1f]">
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">Matola (Sede) • Maputo • Sommershield</span>
                </div>
              </div>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
