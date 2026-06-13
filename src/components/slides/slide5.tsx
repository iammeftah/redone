import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: EASE },
});

const lots = [
  {
    icon: "🧱",
    label: "Cloisons BA13",
    desc: "Ossature métallique galvanisée + plaques de plâtre 13 mm + laine minérale 45 mm. Coupe-feu CF60 / CF120 pour zones à enjeu.",
  },
  {
    icon: "⬜",
    label: "Faux plafonds",
    desc: "Dalles minérales 60×60 cm (bureaux, salles) et plaques BA13 (zones humides, couloirs). Masquent les réseaux et améliorent l'acoustique.",
  },
  {
    icon: "🪵",
    label: "Revêtements",
    desc: "Carrelage céramique (sanitaires, circulations), PVC souple (bureaux), chape lissée (locaux techniques), enduit monocouche teinté en façade.",
  },
  {
    icon: "❄️",
    label: "Réseaux CVC",
    desc: "CTA par zone · Ventilo-convecteurs encastrés · Gaines acier galvanisé isolées · Bouches soufflage & reprise · GTB supervision centralisée.",
  },
  {
    icon: "⚡",
    label: "Électricité & Courants faibles",
    desc: "Tirage câbles, appareillages, caméras de surveillance, miroirs de sécurité, postes TV.",
  },
  {
    icon: "🔥",
    label: "Protection incendie",
    desc: "Sprinklers (RIA), gaines de désenfumage, détecteurs — validés par SEPSI selon le RGC marocain.",
  },
];

export default function Slide5() {
  return (
    <div className="slide bg-white flex flex-col justify-center relative overflow-hidden">
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 bg-[#C8A97E]"
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
        transition={{ duration: 0.9 }} style={{ transformOrigin: "top" }}
      />

      <div className="relative z-10 px-16 py-10">
        <motion.span className="text-[#C8A97E] text-xs tracking-[0.4em] uppercase mb-3 block" {...up(0.1)}>
          Chapitre 2 · Second Œuvre
        </motion.span>
        <motion.h2
          className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold text-[#2C2820] leading-tight mb-2"
          {...up(0.2)}
        >
          Les <span className="text-[#C8A97E]">Lots du Second Œuvre</span> observés
        </motion.h2>
        <motion.div className="w-14 h-0.5 bg-[#C8A97E] mb-6" {...up(0.28)} />

        <div className="grid grid-cols-3 gap-4">
          {lots.map((lot, i) => (
            <motion.div
              key={lot.label}
              className="border border-[#EDE6D8] bg-[#FAF8F4] rounded-lg p-5"
              {...up(0.3 + i * 0.09)}
            >
              <div className="text-3xl mb-3">{lot.icon}</div>
              <h3 className="text-[#2C2820] text-sm font-bold mb-2">{lot.label}</h3>
              <p className="text-[#4A3E30] text-xs leading-relaxed">{lot.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-5 flex items-center gap-3 border border-[#C8A97E] bg-[#FBF6EE] rounded-lg px-5 py-3"
          {...up(0.88)}
        >
          <span className="text-[#C8A97E] font-bold text-sm shrink-0">💡 Enjeu clé :</span>
          <span className="text-[#2C2820] text-sm">
            Le second œuvre représente <strong>40 à 60 %</strong> du coût total d'un bâtiment tertiaire.
            Sa qualité d'exécution conditionne directement le <strong>confort des usagers</strong> et la{" "}
            <strong>performance énergétique</strong> sur toute la durée de vie du bâtiment.
          </span>
        </motion.div>
      </div>

      <div className="absolute bottom-6 right-8 text-[#D0C5B0] text-xs font-mono tracking-widest">05 / 09</div>
    </div>
  );
}