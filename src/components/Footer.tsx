import LogoSVG from "./LogoSVG";

const Footer = () => (
  <footer className="bg-[#1c3a27] text-[#eef2e9] py-12 sm:py-14 border-t border-[#1c3a27]">
    <div className="max-w-6xl mx-auto px-5 sm:px-6">
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-16">
        <div className="flex-shrink-0 bg-white/95 p-2.5 rounded-2xl shadow-sm">
          <LogoSVG size="small" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center sm:text-left flex-1 w-full">
          <div>
            <span className="text-[10px] font-body font-bold text-[#e8c66a] uppercase tracking-wider block mb-1">Unidade Central</span>
            <h4 className="font-body font-bold text-white text-sm mb-1.5">Matola (Sede)</h4>
            <a href="https://wa.me/258853710487" className="font-body text-xs text-white/85 hover:text-[#e8c66a] block mb-1.5 transition-colors">+258 85 371 0487</a>
            <p className="font-body text-xs text-white/60 leading-relaxed">EN4, Ceres, semáforos da Shoprite — Centro Comercial, 1° Andar nr 9</p>
          </div>
          <div>
            <span className="text-[10px] font-body font-bold text-white/50 uppercase tracking-wider block mb-1">Filial Cidade</span>
            <h4 className="font-body font-bold text-white text-sm mb-1.5">Maputo Cidade</h4>
            <a href="https://wa.me/258835883700" className="font-body text-xs text-white/85 hover:text-[#e8c66a] block mb-1.5 transition-colors">+258 83 588 3700</a>
            <p className="font-body text-xs text-white/60 leading-relaxed">Av. Josina Machel esq. c/ Av. Karl Marx, junto ao ginásio IR Fitness</p>
          </div>
          <div>
            <span className="text-[10px] font-body font-bold text-white/50 uppercase tracking-wider block mb-1">Filial Sommershield</span>
            <h4 className="font-body font-bold text-white text-sm mb-1.5">Sommershield</h4>
            <a href="https://wa.me/258844631159" className="font-body text-xs text-white/85 hover:text-[#e8c66a] block mb-1.5 transition-colors">+258 84 463 1159</a>
            <p className="font-body text-xs text-white/60 leading-relaxed">Edifício Kosmoz — Av. Elias Lucas Kumato, próximo à Fundação Guebuza</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-center gap-2">
        <p className="font-body text-xs text-white/60">© 2026 Crespo Cresce — Terapia Capilar Especializada. Todos os direitos reservados.</p>
        <p className="font-body text-[11px] text-white/45">Cuidado natural & ciência capilar em Moçambique.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
