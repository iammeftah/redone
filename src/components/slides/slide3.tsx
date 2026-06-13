import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: EASE },
});

const stats = [
  { value: "1971", label: "Fondée par les frères Kabbaj" },
  { value: "11,1B", label: "MAD de CA consolidé (2024)" },
  { value: "20 000+", label: "Collaborateurs" },
  { value: "8", label: "Pays africains" },
];

const domains = [
  { label: "Génie Civil", desc: "Barrages, ponts, tunnels, autoroutes" },
  { label: "Bâtiment", desc: "Résidentiel, tertiaire, universitaire, hospitalier" },
  { label: "Maritime & Portuaire", desc: "Dragage, quais, ouvrages côtiers" },
  { label: "Énergie & Industrie", desc: "Infrastructures énergétiques, hydraulique" },
  { label: "Travaux Spéciaux", desc: "Fondations spéciales, consolidations" },
];

export default function Slide3() {
  return (
    <div className="slide bg-white flex flex-col justify-center relative overflow-hidden">
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 bg-[#C8A97E]"
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
        transition={{ duration: 0.9 }} style={{ transformOrigin: "top" }}
      />
      <div className="absolute right-0 top-0 bottom-0 w-[42%] bg-[#FAF8F4]" />
      <div className="absolute right-[42%] top-0 bottom-0 w-px bg-[#EDE6D8]" />

      <div className="relative z-10 flex h-full">
        <div className="w-[58%] flex flex-col justify-center px-16 py-12">
          <motion.span className="text-[#C8A97E] text-xs tracking-[0.4em] uppercase mb-4 block" {...up(0.1)}>
            Chapitre 1 · Entreprise
          </motion.span>
          <motion.h2
            className="font-display text-[clamp(1.8rem,3.5vw,3rem)] font-bold text-[#2C2820] leading-tight mb-2"
            {...up(0.2)}
          >
            La <span className="text-[#C8A97E]">SGTM</span>
          </motion.h2>
          <motion.div className="w-14 h-0.5 bg-[#C8A97E] mb-5" {...up(0.28)} />
          <motion.p className="text-[#4A3E30] text-sm leading-relaxed mb-7 max-w-sm" {...up(0.32)}>
            Société Générale des Travaux du Maroc — groupe multi-spécialiste fondé en{" "}
            <strong>1971</strong>, leader national du BTP, coté à la Bourse de Casablanca
            depuis <strong>2025</strong>, certifié ISO 9001, présent dans{" "}
            <strong>8 pays africains</strong>. Résultat net <strong>589,6 M MAD</strong> (2024).
          </motion.p>
          <div className="grid grid-cols-2 gap-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.value}
                className="border border-[#EDE6D8] p-4 rounded-lg bg-white"
                {...up(0.38 + i * 0.08)}
              >
                <div className="font-display text-2xl font-bold text-[#C8A97E] mb-0.5">{s.value}</div>
                <div className="text-[#4A3E30] text-[11px] leading-tight">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="w-[42%] flex flex-col justify-center px-10 py-12">
          <motion.h3 className="font-display text-base text-[#2C2820] font-semibold mb-4" {...up(0.3)}>
            5 domaines d'activité
          </motion.h3>
          <div className="flex flex-col gap-3 mb-6">
            {domains.map((d, i) => (
              <motion.div key={d.label} className="flex items-start gap-3" {...up(0.35 + i * 0.07)}>
                <div className="w-1.5 h-1.5 rounded-full bg-[#C8A97E] mt-1.5 shrink-0" />
                <div>
                  <div className="text-[#2C2820] text-sm font-semibold">{d.label}</div>
                  <div className="text-[#7A6A55] text-xs mt-0.5">{d.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div className="border-l-2 border-[#C8A97E] pl-4 mb-5" {...up(0.7)}>
            <p className="text-[#4A3E30] text-xs leading-relaxed">
              Réalisations emblématiques :{" "}
              <strong className="text-[#2C2820]">
                Aéroport Mohammed V, Twin Center Casablanca, Morocco Mall, Barrage Tiouine, Campus UM6P Ben Guérir
              </strong>
            </p>
            <p className="text-[#7A6A55] text-[10px] mt-1.5">+1 000 projets · +150 clients publics et privés</p>
          </motion.div>
          <motion.div className="flex flex-wrap gap-2" {...up(0.8)}>
            {["ISO 9001", "HSE Certifié", "2 800+ engins", "14 sites logistiques"].map((tag) => (
              <span key={tag} className="text-[10px] tracking-wider border border-[#EDE6D8] text-[#4A3E30] px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 text-[#D0C5B0] text-xs font-mono tracking-widest z-10">03 / 09</div>
    </div>
  );
}