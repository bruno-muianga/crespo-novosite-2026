import { ShieldCheck, Sparkles, Award, Users } from "lucide-react";

const diferenciais = [
  {
    icon: <ShieldCheck className="w-5 h-5 text-brand-green" />,
    title: "Terapia Capilar Baseada em Ciência",
    desc: "Não usamos soluções genéricas. Avaliamos o couro cabeludo com tricoscopia para prescrever o tratamento exato que o seu fio precisa.",
  },
  {
    icon: <Sparkles className="w-5 h-5 text-brand-gold" />,
    title: "Cosmética Botânica Pura",
    desc: "Fórmulas enriquecidas com manteigas africanas, óleos vegetais nobres e ativos botânicos livres de químicas agressivas e sulfatos.",
  },
  {
    icon: <Award className="w-5 h-5 text-brand-green" />,
    title: "Técnicas Livres de Tração Danosa",
    desc: "Tranças, penteados protetores e manuseio delicado que respeitam o folículo piloso, evitando alopécia por tração e quebras na raiz.",
  },
  {
    icon: <Users className="w-5 h-5 text-brand-gold" />,
    title: "Comunidade & Autoestima Genuína",
    desc: "Mais de 1.500 mulheres e crianças acolhidas num ambiente caloroso que celebra o orgulho e a ancestralidade do cabelo natural.",
  },
];

const PorqueSection = () => (
  <section id="porque" className="py-20 sm:py-28 bg-card/60 border-t border-border/60 scroll-mt-16 overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 fade-in-section">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
        <span className="inline-block font-body text-[11px] sm:text-xs font-bold tracking-[0.2em] text-brand-gold uppercase mb-3">
          Compromisso com a Excelência
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
          Porquê Escolher o Crespo Cresce?
        </h2>
        <div className="w-12 h-0.5 bg-brand-gold/60 mx-auto mb-4" />
        <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed">
          Unimos ciência capilar avançada e respeito absoluto à textura original para devolver a vitalidade e o comprimento ao seu cabelo.
        </p>
      </div>

      {/* Asymmetric Editorial Layout: Quote & Experience on Left, 4 Differentiators on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left Column: Big Statement / Brand Heart */}
        <div className="lg:col-span-5 bg-gradient-to-br from-brand-green/10 via-card to-brand-gold/10 rounded-3xl p-8 sm:p-10 border border-brand-green/20 shadow-sm flex flex-col justify-between">
          <div>
            <span className="font-script text-3xl sm:text-4xl text-brand-gold block mb-3">
              Natural Luxury African
            </span>
            <blockquote className="font-display text-2xl sm:text-3xl text-foreground font-semibold leading-snug mb-6">
              "O seu cabelo crespo não precisa de ser domado. Precisa de ser compreendido, nutrido e celebrado."
            </blockquote>
            <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed mb-8">
              No Crespo Cresce, cada atendimento é um ritual de reconexão. Tratamos a queda, a quebra e a caspa na raiz do problema, para que você sinta orgulho todos os dias.
            </p>
          </div>

          {/* Social Proof Metric Pill */}
          <div className="pt-6 border-t border-border/60 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-green text-white flex items-center justify-center font-display font-bold text-xl flex-shrink-0">
              1.5k+
            </div>
            <div>
              <span className="block font-body font-bold text-sm text-foreground">Transformações Reais</span>
              <span className="text-xs text-muted-foreground font-body">Crianças e adultos em Moçambique</span>
            </div>
          </div>
        </div>

        {/* Right Column: 4 Distinct Pillars with Clean Horizontal Treatment */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {diferenciais.map((d) => (
            <div
              key={d.title}
              className="bg-card rounded-2xl p-6 border border-border/70 shadow-sm hover:shadow-md hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-background border border-border/80 flex items-center justify-center mb-4 shadow-sm">
                  {d.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2 leading-snug">
                  {d.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {d.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  </section>
);

export default PorqueSection;
