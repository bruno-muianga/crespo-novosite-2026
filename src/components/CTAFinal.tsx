import { MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

const locations = [
  {
    name: "Matola",
    badge: "Sede",
    isSede: true,
    phone: "+258 85 371 0487",
    wa: "https://wa.me/258853710487?text=Olá!%20Quero%20agendar%20na%20Matola%20(Sede)%20no%20Crespo%20Cresce",
    address: "EN4, Ceres, semáforos da Shoprite em frente à Construa (1° Andar, nr 9)",
  },
  {
    name: "Maputo Cidade",
    badge: "Salão",
    isSede: false,
    phone: "+258 83 588 3700",
    wa: "https://wa.me/258835883700?text=Olá!%20Quero%20agendar%20em%20Maputo%20no%20Crespo%20Cresce",
    address: "Av. Josina Machel esq. c/ Av. Karl Marx, junto ao ginásio IR Fitness",
  },
  {
    name: "Sommershield",
    badge: "Salão",
    isSede: false,
    phone: "+258 84 463 1159",
    wa: "https://wa.me/258844631159?text=Olá!%20Quero%20agendar%20na%20Sommershield%20no%20Crespo%20Cresce",
    address: "Edifício Kosmoz — Av. Elias Lucas Kumato (próximo à Fundação Armando Emílio Guebuza)",
  },
];

const CTAFinal = () => (
  <section
    id="contacto"
    className="relative py-20 sm:py-28 md:py-32 overflow-hidden scroll-mt-16 border-t border-[#1c3a27]/10"
    style={{
      background:
        "linear-gradient(160deg, #eef2e9 0%, #e1ead9 50%, #d8e4cf 100%)",
    }}
  >
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center fade-in-section">
      <span className="inline-block font-body text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#8c6b1f] uppercase mb-3">
        Agendamentos & Reservas
      </span>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#1c3a27] mb-4">
        Pronta para cuidar do seu cabelo?
      </h2>
      <div className="w-12 h-0.5 bg-[#1c3a27]/25 mx-auto mb-5" />
      <p className="font-body text-[#1c3a27]/75 text-sm sm:text-base mb-12 sm:mb-16 max-w-xl mx-auto leading-relaxed">
        Escolha o salão da sua preferência e fale diretamente com a nossa equipa especializada via WhatsApp.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 text-left">
        {locations.map((l) => (
          <div
            key={l.name}
            className={`flex flex-col justify-between rounded-3xl p-6 sm:p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${
              l.isSede
                ? "bg-white border-2 border-[#1c3a27]/35 shadow-[0_14px_40px_rgba(28,58,39,0.12)]"
                : "bg-white/85 border border-[#1c3a27]/10 shadow-sm hover:shadow-lg hover:border-[#1c3a27]/25"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1c3a27]">
                  {l.name}
                </h3>
                <span
                  className={`text-[10px] font-body font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                    l.isSede
                      ? "bg-[#1c3a27] text-white"
                      : "bg-[#eef2e9] text-[#1c3a27] border border-[#1c3a27]/15"
                  }`}
                >
                  {l.badge}
                </span>
              </div>
              <p className="font-body text-xs sm:text-sm text-[#1c3a27]/70 leading-relaxed mb-4 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8c6b1f] flex-shrink-0 mt-0.5" />
                <span>{l.address}</span>
              </p>
              <p className="font-body text-xs sm:text-sm text-[#1c3a27] font-semibold mb-6 flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#1c3a27]" />
                <span>{l.phone}</span>
              </p>
            </div>

            <a
              href={l.wa}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-body font-semibold text-xs sm:text-sm transition-all shadow-sm w-full active:scale-95 ${
                l.isSede
                  ? "bg-[#1c3a27] hover:bg-[#142b1c] text-white shadow-md"
                  : "bg-[#eef2e9] hover:bg-[#1c3a27] text-[#1c3a27] hover:text-white border border-[#1c3a27]/15"
              }`}
            >
              <WhatsAppIcon className="w-4 h-4" />
              Agendar no WhatsApp
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CTAFinal;
