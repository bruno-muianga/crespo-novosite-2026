import { MapPin, ArrowDown, Sparkles, Microscope, Leaf, ShieldCheck } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import fotoPrincipal from "../assets/depoimento-transformacao.jpg";
import fotoCrescimento from "../assets/depoimento-crescimento.jpg";
import fotoInfantil from "../assets/depoimento-crianca.jpg";

const especialidades = [
  "Crescimento Capilar",
  "Recuperação de Queda",
  "Controle de Caspa",
  "Tranças Protetoras",
];

const Hero = () => {
  const whatsappMatolaLink =
    "https://wa.me/258853710487?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20capilar%20no%20Crespo%20Cresce";

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8"
      style={{
        background:
          "radial-gradient(ellipse 95% 75% at 65% 20%, #103822 0%, #07190f 65%, #040d08 100%)",
      }}
    >
      {/* Subtle ambient light auras */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-green/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: Editorial Brand Statement & CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Minimalist Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 backdrop-blur-md mb-6">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span className="text-[11px] sm:text-xs font-body font-bold text-brand-gold tracking-[0.2em] uppercase">
                Natural Luxury African • Terapia Capilar
              </span>
            </div>

            {/* Hero Headline */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[64px] font-bold text-white leading-[1.08] tracking-tight mb-5">
              Ciência, Raiz e Poder para o Seu{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-[#f2d680] to-brand-gold italic font-semibold">
                Cabelo Crespo.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="font-body text-sm sm:text-base md:text-lg text-brand-cream/80 max-w-xl leading-relaxed mb-7">
              O primeiro centro especializado em terapia capilar e tricologia em Moçambique dedicado exclusivamente à saúde, crescimento e beleza genuína dos fios naturais.
            </p>

            {/* Specialty Tags */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-8 max-w-xl">
              {especialidades.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-body font-medium text-brand-cream/90 bg-white/[0.05] border border-white/10 backdrop-blur-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto mb-10">
              <a
                href={whatsappMatolaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-body font-bold text-brand-black text-sm bg-gradient-to-r from-brand-gold via-[#e8c66a] to-brand-gold hover:brightness-105 shadow-[0_12px_40px_rgba(212,175,55,0.3)] active:scale-95 transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
                Agendar Avaliação Capilar
              </a>
              <a
                href="#sobre-salao"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-body font-medium text-brand-cream hover:text-white border border-white/15 hover:border-brand-gold/40 hover:bg-white/5 text-sm transition-all active:scale-95"
              >
                Conhecer o Salão ↓
              </a>
            </div>

            {/* Locations Bar */}
            <div className="pt-6 border-t border-white/10 w-full max-w-xl flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5 text-xs font-body text-brand-cream/70">
              <span className="flex items-center gap-1.5 font-semibold text-brand-gold">
                <MapPin className="w-3.5 h-3.5 text-brand-gold" /> Matola (Sede)
              </span>
              <span className="text-white/20">•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-gold/70" /> Maputo Cidade
              </span>
              <span className="text-white/20">•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-gold/70" /> Sommershield
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Creative Asymmetric Bento Showcase (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-stretch">
              
              {/* Main Tall Editorial Image */}
              <div className="col-span-7 relative group rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-gold/30 shadow-2xl aspect-[3/4] bg-black/40">
                <img
                  src={fotoPrincipal}
                  alt="Transformação e brilho natural no Crespo Cresce"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5">
                  <span className="inline-block text-[10px] font-body font-bold uppercase tracking-widest text-brand-gold mb-0.5">
                    Terapia Capilar
                  </span>
                  <p className="font-display text-sm sm:text-base font-bold text-white leading-snug">
                    Vitalidade & Textura Natural
                  </p>
                </div>
              </div>

              {/* Right Stacked Column inside Bento */}
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                
                {/* Top Small Photo */}
                <div className="relative group rounded-2xl overflow-hidden border border-white/15 shadow-xl flex-1 min-h-[140px] bg-black/40">
                  <img
                    src={fotoCrescimento}
                    alt="Evolução e crescimento capilar acompanhado"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-body font-semibold text-white">
                    Crescimento Real
                  </span>
                </div>

                {/* Bottom Small Photo */}
                <div className="relative group rounded-2xl overflow-hidden border border-white/15 shadow-xl flex-1 min-h-[140px] bg-black/40">
                  <img
                    src={fotoInfantil}
                    alt="Cuidado infantil delicado no Crespo Cresce"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-body font-semibold text-white">
                    Cuidado Infantil
                  </span>
                </div>

              </div>

              {/* Bottom Full-Width Glass Metrics Strip */}
              <div className="col-span-12 grid grid-cols-3 gap-2 sm:gap-3 pt-1">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-3 text-center">
                  <Microscope className="w-4 h-4 text-brand-gold mx-auto mb-1" />
                  <span className="block text-[11px] font-body font-bold text-white">Tricoscopia</span>
                  <span className="block text-[10px] font-body text-brand-cream/60">Diagnóstico Real</span>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-3 text-center">
                  <Leaf className="w-4 h-4 text-brand-gold mx-auto mb-1" />
                  <span className="block text-[11px] font-body font-bold text-white">100% Natural</span>
                  <span className="block text-[10px] font-body text-brand-cream/60">Sem Químicas</span>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-3 text-center">
                  <ShieldCheck className="w-4 h-4 text-brand-gold mx-auto mb-1" />
                  <span className="block text-[11px] font-body font-bold text-white">+1.500</span>
                  <span className="block text-[10px] font-body text-brand-cream/60">Clientes Felizes</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll down subtle indicator */}
        <div className="mt-10 sm:mt-14 flex justify-center">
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
