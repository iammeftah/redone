import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: EASE },
});

export default function Slide7() {
  return (
    <div className="slide bg-white flex flex-col justify-center relative overflow-hidden">
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 bg-[#C8A97E]"
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
        transition={{ duration: 0.9 }} style={{ transformOrigin: "top" }}
      />
      <div className="absolute right-0 top-0 bottom-0 w-[40%] bg-[#FAF8F4]" />
      <div className="absolute right-[40%] top-0 bottom-0 w-px bg-[#EDE6D8]" />

      <div className="relative z-10 flex h-full">
        {/* Left: thermal analysis */}
        <div className="w-[60%] flex flex-col justify-center px-16 py-12">
          <motion.span className="text-[#C8A97E] text-xs tracking-[0.4em] uppercase mb-3 block" {...up(0.1)}>
            Chapitre 4 · Performance Énergétique
          </motion.span>
          <motion.h2
            className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-bold text-[#2C2820] leading-tight mb-5"
            {...up(0.2)}
          >
            Analyse <span className="text-[#C8A97E]">Thermique</span>
          </motion.h2>

          {/* Calculation block */}
          <motion.div className="bg-[#FAF8F4] border border-[#EDE6D8] rounded-xl p-5 mb-5" {...up(0.3)}>
            <div className="text-[#C8A97E] text-[10px] tracking-widest uppercase mb-3">Calcul du doublage — Façades Est & Ouest</div>
            <div className="flex flex-col gap-2">
              {[
                { label: "Laine de roche 45 mm (λ = 0,035 W/m·K)", val: "R = 1,29 m²·K/W" },
                { label: "Mur béton banché 15 cm", val: "R ≈ 0,12 m²·K/W" },
                { label: "Résistances superficielles", val: "R = 0,17 m²·K/W" },
                { label: "Résistance totale paroi", val: "Rtotal ≈ 1,58 m²·K/W", highlight: true },
                { label: "Coefficient U paroi", val: "U ≈ 0,63 W/m²·K", highlight: true },
                { label: "Limite RTCM zone H3 (murs ext.)", val: "Umax = 0,80 W/m²·K", check: true },
              ].map((row, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between text-xs py-1.5 px-2 rounded ${
                    row.check
                      ? "bg-green-50 border border-green-200"
                      : row.highlight
                      ? "bg-[#FBF6EE] border border-[#EDE6D8]"
                      : ""
                  }`}
                >
                  <span className="text-[#4A3E30]">{row.label}</span>
                  <span className={`font-mono font-bold ml-4 shrink-0 ${row.check ? "text-green-700" : "text-[#C8A97E]"}`}>
                    {row.check ? "✓ " : ""}{row.val}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* STD results */}
          <motion.div className="bg-[#EEF7EE] border border-green-200 rounded-lg px-5 py-3" {...up(0.7)}>
            <div className="text-green-800 text-xs font-bold mb-1">
              Simulations Thermiques Dynamiques (STD) — ATOMAS
            </div>
            <div className="text-green-900 text-sm">
              Température intérieure maintenue entre <strong>22 °C et 26 °C</strong> en été,
              avec Text = 40 °C à Ben Guérir, grâce au doublage thermique + vitrages Fs ≤ 0,25 + système CVC.
            </div>
          </motion.div>
        </div>

        {/* Right: key principles */}
        <div className="w-[40%] flex flex-col justify-center px-10 py-12">
          <motion.h3 className="text-[#2C2820] font-semibold text-sm mb-5" {...up(0.3)}>
            Leviers du second œuvre sur la performance
          </motion.h3>
          <div className="flex flex-col gap-4">
            {[
              {
                icon: "🧱",
                title: "Isolation intérieure",
                body: "Doublage laine de roche côté façades Est & Ouest — réduction déperditions par transmission.",
              },
              {
                icon: "🌬️",
                title: "Gaines CVC isolées",
                body: "25 mm laine de verre + pare-vapeur aluminium sur toutes les gaines de soufflage — élimine les pertes en plénums.",
              },
              {
                icon: "🔕",
                title: "Étanchéité à l'air",
                body: "Joints menuiseries, continuité membranes — jusqu'à 20 % des déperditions évitées.",
              },
              {
                icon: "🔊",
                title: "Confort acoustique",
                body: "BA13 + laine minérale : Rw 42 – 50 dB. Dalles minérales réduisent le temps de réverbération en salle.",
              },
            ].map((item, i) => (
              <motion.div key={item.title} className="flex gap-3" {...up(0.38 + i * 0.09)}>
                <span className="text-2xl shrink-0">{item.icon}</span>
                <div>
                  <div className="text-[#2C2820] text-sm font-semibold">{item.title}</div>
                  <div className="text-[#4A3E30] text-xs mt-0.5 leading-relaxed">{item.body}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 text-[#D0C5B0] text-xs font-mono tracking-widest z-10">07 / 09</div>
    </div>
  );
}