import { Microscope, Sparkles, HeartHandshake, ShieldCheck, ArrowDown } from "lucide-react";

const tratamentos = [
  {
    icon: <Microscope className="w-5 h-5 text-brand-gold" />,
    number: "01",
    title: "Tricoscopia & Diagnóstico Científico",
    desc: "Avaliamos a haste e o couro cabeludo com lentes de alta precisão para identificar causas de queda, quebra e desequilíbrios.",
  },
  {
    icon: <Sparkles className="w-5 h-5 text-brand-gold" />,
    number: "02",
    title: "Estímulo de Crescimento & Densidade",
    desc: "Protocolos contínuos com fitoterápicos, ozonioterapia e ativos botânicos que aceleram o crescimento e recuperam o volume.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-brand-gold" />,
    number: "03",
    title: "Controle de Caspa & Saúde do Couro",
    desc: "Tratamento desintoxicante e regulador da microbiota para eliminar descamação, oleosidade excessiva e comichão.",
  },
  {
    icon: <HeartHandshake className="w-5 h-5 text-brand-gold" />,
    number: "04",
    title: "Tranças & Estilos Protetores Sem Danos",
    desc: "Técnicas que respeitam o limite de tração dos fios, promovendo retenção de comprimento e proteção da raiz.",
  },
];

const SobreSalaoSection = () => {
  return (
    <section
      id="sobre-salao"
      className="relative py-20 sm:py-28 bg-background overflow-hidden scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 fade-in-section">
        
        {/* Editorial Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block font-body text-[11px] sm:text-xs font-bold tracking-[0.2em] text-brand-green uppercase mb-3">
            O Nosso Espaço · A Nossa Ciência
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Sobre o Salão Crespo Cresce
          </h2>
          <div className="w-12 h-0.5 bg-brand-gold/60 mx-auto mb-5" />
          <p className="font-body text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            Muito mais do que um salão convencional, somos o primeiro <strong>Centro Especializado em Terapia Capilar para Cabelos Crespos</strong> em Moçambique, focado em devolver a saúde e o orgulho ao seu fio natural.
          </p>
        </div>

        {/* Narrative Feature Block */}
        <div className="bg-card rounded-3xl p-8 sm:p-12 border border-border/70 shadow-sm mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4 text-foreground/90 font-body text-sm sm:text-base leading-relaxed">
              <span className="font-script text-2xl sm:text-3xl text-brand-gold block">
                Cuidado com Rigor & Amor
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                Acreditamos que o cabelo crespo precisa de ciência, não de padrões impostos.
              </h3>
              <p className="text-muted-foreground">
                Durante anos, o cabelo crespo foi submetido a químicas agressivas e procedimentos danosos. No <strong>Crespo Cresce</strong>, mudamos esse paradigma: tratamos cada couro cabeludo de forma clínica e personalizada, aliando ativos botânicos naturais e diagnóstico de tricoscopia.
              </p>
              <p className="text-muted-foreground">
                Seja para recuperar fios fragilizados, controlar a queda, tratar a caspa persistente ou aprender a cuidar dos caracóis das crianças com paciência e amor, as nossas terapeutas especializadas estão consigo em cada etapa.
              </p>
            </div>

            {/* Quick Badge / Highlight on the Right */}
            <div className="lg:col-span-4 bg-gradient-to-br from-brand-green/10 via-brand-green/5 to-transparent rounded-2xl p-6 sm:p-8 border border-brand-green/20 text-center">
              <span className="text-4xl font-display font-bold text-brand-green block mb-1">
                100%
              </span>
              <span className="text-xs font-body font-bold text-foreground uppercase tracking-wider block mb-2">
                Foco no Cabelo Natural
              </span>
              <p className="text-xs font-body text-muted-foreground leading-relaxed">
                Sem químicas de alisamento. Apenas saúde, crescimento e vitalidade da raiz às pontas.
              </p>
            </div>

          </div>
        </div>

        {/* 4 Specialized Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-14">
          {tratamentos.map((t) => (
            <div
              key={t.title}
              className="group bg-card rounded-2xl p-6 border border-border/70 shadow-sm hover:shadow-xl hover:border-brand-gold/40 transition-all duration-300 hover:-translate-y-1 relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center transition-transform group-hover:scale-105">
                    {t.icon}
                  </div>
                  <span className="font-display font-bold text-base text-muted-foreground/30">
                    {t.number}
                  </span>
                </div>
                <h4 className="font-display text-base sm:text-lg font-bold text-foreground mb-2 leading-snug">
                  {t.title}
                </h4>
                <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {t.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Elegant Bridge to Casos Reais */}
        <div className="text-center pt-4">
          <a
            href="#depoimentos"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-body font-bold text-brand-green hover:text-brand-green-dark transition-colors"
          >
            <span>Veja abaixo as transformações reais das nossas clientes</span>
            <ArrowDown className="w-4 h-4 animate-bounce-arrow" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default SobreSalaoSection;
