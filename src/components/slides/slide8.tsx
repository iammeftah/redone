import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: EASE },
});

const strengths = [
  { text: "Coordination inter-corps d'état via Plans de Synthèse Réseaux (PSR) en BIM — conflits anticipés avant exécution." },
  { text: "Matériaux conformes aux spécifications : plaques BA13, dalles minérales, laine de roche, gaines CVC isolées." },
  { text: "Système qualité rigoureux : FNC, contrôles croisés SGTM / SOCOTEC / JESA." },
  { text: "Équipes sensibilisées à la continuité de l'isolation et au traitement des ponts thermiques." },
];

const improvements = [
  { text: "Ruptures de stock (dalles, profilés) — arrêts ponctuels, retards de planning. Anticiper les commandes, constituer des stocks tampons." },
  { text: "Connaissance insuffisante des détails thermiques chez certains ouvriers (ponts thermiques, retour isolant autour des menuiseries)." },
  { text: "Stockage des matériaux parfois exposé à l'humidité et aux chocs — renforcer les aires de stockage couvertes." },
  { text: "Clôture de certaines FNC en retard — nuit à la lisibilité du tableau de bord qualité." },
];

const recommendations = [
  { num: "1", text: "Toolbox meetings sur les ponts thermiques & pare-vapeur animés par le responsable qualité ou le BET." },
  { num: "2", text: "Infiltrométries partielles par zone en cours d'exécution — corriger avant fermeture des plafonds." },
  { num: "3", text: "Test de fumée des gaines de désenfumage avant fermeture des faux plafonds." },
  { num: "4", text: "Tableau de bord énergétique prévisionnel basé sur les STD pour comparer aux objectifs RTCM dès la réception." },
  { num: "5", text: "Généraliser l'usage du BIM pour les levés d'avancement et la gestion des réserves." },
];

export default function Slide8() {
  return (
    <div className="slide bg-[#FAF8F4] flex flex-col justify-center relative overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8A97E] via-[#D4A853] to-[#C8A97E]"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 1.0, ease: "easeInOut" as const }}
        style={{ transformOrigin: "left" }}
      />

      <div className="relative z-10 px-16 py-8">
        <motion.span className="text-[#C8A97E] text-xs tracking-[0.4em] uppercase mb-3 block" {...up(0.1)}>
          Chapitre 4 · Analyse Critique
        </motion.span>
        <motion.h2
          className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-bold text-[#2C2820] leading-tight mb-5"
          {...up(0.2)}
        >
          Points Forts, <span className="text-[#C8A97E]">Améliorations</span> &amp; Recommandations
        </motion.h2>

        <div className="grid grid-cols-3 gap-5">
          {/* Strengths */}
          <motion.div className="bg-white border border-[#EDE6D8] rounded-xl p-5" {...up(0.3)}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">✅</span>
              <h3 className="text-[#2C2820] text-sm font-bold">Points forts</h3>
            </div>
            <div className="flex flex-col gap-3">
              {strengths.map((s, i) => (
                <div key={i} className="flex gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#81B29A] mt-1.5 shrink-0" />
                  <p className="text-[#4A3E30] text-xs leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Improvements */}
          <motion.div className="bg-white border border-[#EDE6D8] rounded-xl p-5" {...up(0.4)}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">⚠️</span>
              <h3 className="text-[#2C2820] text-sm font-bold">Points d'amélioration</h3>
            </div>
            <div className="flex flex-col gap-3">
              {improvements.map((s, i) => (
                <div key={i} className="flex gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#E07A5F] mt-1.5 shrink-0" />
                  <p className="text-[#4A3E30] text-xs leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recommendations */}
          <motion.div className="bg-white border border-[#C8A97E] rounded-xl p-5" {...up(0.5)}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">💡</span>
              <h3 className="text-[#2C2820] text-sm font-bold">Recommandations</h3>
            </div>
            <div className="flex flex-col gap-3">
              {recommendations.map((r) => (
                <div key={r.num} className="flex gap-3">
                  <span className="text-[#C8A97E] font-mono font-bold text-sm shrink-0">{r.num}.</span>
                  <p className="text-[#4A3E30] text-xs leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 text-[#D0C5B0] text-xs font-mono tracking-widest">08 / 09</div>
    </div>
  );
}