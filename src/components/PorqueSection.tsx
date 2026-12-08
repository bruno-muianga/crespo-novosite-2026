import { ShieldCheck, Sparkles, Award, Users } from "lucide-react";

const diferenciais = [
  {
    icon: <ShieldCheck className="w-5 h-5 text-[#1c3a27]" />,
    title: "Terapia Capilar Baseada em Ciência",
    desc: "Não usamos soluções genéricas. Avaliamos o couro cabeludo com tricoscopia para prescrever o tratamento exato que o seu fio precisa.",
  },
  {
    icon: <Sparkles className="w-5 h-5 text-[#8c6b1f]" />,
    title: "Cosmética Botânica Pura",
    desc: "Fórmulas enriquecidas com manteigas africanas, óleos vegetais nobres e ativos botânicos livres de químicas agressivas e sulfatos.",
  },
  {
    icon: <Award className="w-5 h-5 text-[#1c3a27]" />,
    title: "Técnicas Livres de Tração Danosa",
    desc: "Tranças, penteados protetores e manuseio delicado que respeitam o folículo piloso, evitando alopécia por tração e quebras na raiz.",
  },
  {
    icon: <Users className="w-5 h-5 text-[#8c6b1f]" />,
    title: "Comunidade & Autoestima Genuína",
    desc: "Mais de 1.500 mulheres e crianças acolhidas num ambiente caloroso que celebra o orgulho e a ancestralidade do cabelo natural.",
  },
];

const PorqueSection = () => (
  <section id="porque" className="py-20 sm:py-28 bg-[#fafbf8] border-t border-[#1c3a27]/10 scroll-mt-16 overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 fade-in-section">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
        <span className="inline-block font-body text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#8c6b1f] uppercase mb-3">
          Compromisso com a Excelência
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#1c3a27] mb-4 leading-tight">
          Porquê Escolher o Crespo Cresce?
        </h2>
        <div className="w-12 h-0.5 bg-[#1c3a27]/25 mx-auto mb-4" />
        <p className="font-body text-sm sm:text-base text-[#1c3a27]/75 leading-relaxed">
          Unimos ciência capilar avançada e respeito absoluto à textura original para devolver a vitalidade e o comprimento ao seu cabelo.
        </p>
      </div>

      {/* Asymmetric Editorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        
        {/* Left Column: Big Statement / Brand Heart */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#e4ecdd] via-[#eef2e9] to-[#f7f9f5] rounded-3xl p-8 sm:p-10 border border-[#1c3a27]/15 shadow-sm flex flex-col justify-between">
          <div>
            <span className="font-script text-3xl sm:text-4xl text-[#8c6b1f] block mb-3">
              Natural Luxury African
            </span>
            <blockquote className="font-display text-2xl sm:text-3xl text-[#1c3a27] font-semibold leading-snug mb-6">
              "O seu cabelo crespo não precisa de ser domado. Precisa de ser compreendido, nutrido e celebrado."
            </blockquote>
            <p className="font-body text-xs sm:text-sm text-[#1c3a27]/75 leading-relaxed mb-8">
              No Crespo Cresce, cada atendimento é um ritual de reconexão. Tratamos a queda, a quebra e a caspa na raiz do problema, para que você sinta orgulho todos os dias.
            </p>
          </div>

          {/* Social Proof Metric Pill */}
          <div className="pt-6 border-t border-[#1c3a27]/15 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1c3a27] text-white flex items-center justify-center font-display font-bold text-xl flex-shrink-0">
              1.5k+
            </div>
            <div>
              <span className="block font-body font-bold text-sm text-[#1c3a27]">Transformações Reais</span>
              <span className="text-xs text-[#1c3a27]/70 font-body">Crianças e adultos em Moçambique</span>
            </div>
          </div>
        </div>

        {/* Right Column: 4 Distinct Pillars */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {diferenciais.map((d) => (
            <div
              key={d.title}
              className="bg-white rounded-2xl p-6 border border-[#1c3a27]/10 shadow-sm hover:shadow-[0_12px_30px_rgba(28,58,39,0.08)] hover:border-[#1c3a27]/25 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#eef2e9] border border-[#1c3a27]/10 flex items-center justify-center mb-4">
                  {d.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-[#1c3a27] mb-2 leading-snug">
                  {d.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#1c3a27]/70 leading-relaxed">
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
