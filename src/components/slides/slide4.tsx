import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: EASE },
});

const intervenants = [
  { role: "MOA", name: "UM6P", desc: "Promoteur et futur gestionnaire — finance et pilote le campus" },
  { role: "MOD", name: "JESA", desc: "Jacobs Engineering S.A. — coordination générale, validation études & travaux" },
  { role: "Entreprise générale", name: "SGTM", desc: "Titulaire du marché — planification, exécution, coordination sous-traitants" },
  { role: "BET", name: "ATOMAS", desc: "Études d'exécution structure, fluides, électricité — plans & RFI" },
  { role: "Architecte", name: "Bofil Arquitectura", desc: "Conception, suivi architectural, validation matériaux" },
  { role: "Contrôle technique", name: "SOCOTEC", desc: "Conformité des ouvrages aux normes — visites et rapports" },
  { role: "Sécurité incendie", name: "SEPSI", desc: "Validation installations incendie selon le RGC marocain" },
];

export default function Slide4() {
  return (
    <div className="slide bg-[#FAF8F4] flex flex-col justify-center relative overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8A97E] via-[#D4A853] to-[#C8A97E]"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 1.0, ease: "easeInOut" as const }}
        style={{ transformOrigin: "left" }}
      />

      <div className="relative z-10 px-16 py-10">
        <motion.span className="text-[#C8A97E] text-xs tracking-[0.4em] uppercase mb-3 block" {...up(0.1)}>
          Chapitre 1 · Projet
        </motion.span>
        <motion.h2
          className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold text-[#2C2820] leading-tight mb-2"
          {...up(0.2)}
        >
          Bâtiment <span className="text-[#C8A97E]">Q1</span> — UM6P Ben Guérir
        </motion.h2>
        <motion.div className="w-14 h-0.5 bg-[#C8A97E] mb-6" {...up(0.28)} />

        <div className="grid grid-cols-3 gap-6">
          {/* Left: key facts */}
          <div className="col-span-1 flex flex-col gap-4">
            {[
              { icon: "📐", label: "Type", val: "Pôle académique R+3" },
              { icon: "📏", label: "Emprise au sol", val: "7 316 m²" },
              { icon: "👥", label: "Capacité", val: "2 860 personnes" },
              { icon: "📍", label: "Localisation", val: "Ben Guérir, Marrakech-Safi" },
              { icon: "🌡️", label: "Zone climatique", val: "H3 — chaude semi-aride" },
              { icon: "🏗️", label: "Phase au stage", val: "Second œuvre avancé" },
            ].map((item, i) => (
              <motion.div key={item.label} className="flex items-center gap-3" {...up(0.3 + i * 0.07)}>
                <span className="text-xl w-8 shrink-0">{item.icon}</span>
                <div>
                  <div className="text-[#7A6A55] text-[10px] uppercase tracking-wider">{item.label}</div>
                  <div className="text-[#2C2820] text-sm font-semibold">{item.val}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: intervenants */}
          <div className="col-span-2">
            <motion.h3 className="text-[#C8A97E] text-xs tracking-[0.3em] uppercase mb-4" {...up(0.3)}>
              Intervenants du projet
            </motion.h3>
            <div className="grid grid-cols-2 gap-3">
              {intervenants.map((item, i) => (
                <motion.div
                  key={item.name}
                  className="bg-white border border-[#EDE6D8] rounded-lg p-3"
                  {...up(0.35 + i * 0.07)}
                >
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-[#C8A97E] text-[10px] font-mono uppercase tracking-wider shrink-0">{item.role}</span>
                    <span className="text-[#2C2820] text-sm font-bold">{item.name}</span>
                  </div>
                  <p className="text-[#4A3E30] text-[11px] leading-snug">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 text-[#D0C5B0] text-xs font-mono tracking-widest">04 / 09</div>
    </div>
  );
}