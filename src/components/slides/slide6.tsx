import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: EASE },
});

const steps = [
  { num: "1", title: "Traçage au laser", detail: "Emplacement des cloisons selon plans d'exécution" },
  { num: "2", title: "Pose des rails", detail: "Bande résiliente pour isolation acoustique" },
  { num: "3", title: "Montants (60 cm d'axe)", detail: "Profils C insérés dans les rails" },
  { num: "4", title: "1er passage réseaux", detail: "Câbles électriques avant fermeture" },
  { num: "5", title: "Première peau BA13", detail: "Vissage des plaques côté 1" },
  { num: "6", title: "Laine minérale 45 mm", detail: "Isolation acoustique & thermique" },
  { num: "7", title: "Deuxième peau BA13", detail: "Fermeture de la cloison" },
  { num: "8", title: "Finition", detail: "Joints, calicots, ponçage, peinture" },
];

const difficulties = [
  { prob: "Conflits de réseaux faux plafonds", sol: "Révision PSR par ATOMAS, calepinage alterné" },
  { prob: "Rupture stock dalles minérales", sol: "Fournisseur alternatif validé par architecte" },
  { prob: "Support carrelage non plan (>7 mm)", sol: "Ragréage autolissant, séchage 24 h" },
  { prob: "Défauts d'aplomb cloisons (>3 mm/m)", sol: "Démontage, repose rails, retraçage laser" },
  { prob: "Conflit sprinklers / bouches soufflage", sol: "Réunion tripartite SGTM–SEPSI–CVC, repositionnement" },
];

export default function Slide6() {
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
          Chapitre 3 · Suivi Chantier
        </motion.span>
        <motion.h2
          className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold text-[#2C2820] leading-tight mb-6"
          {...up(0.2)}
        >
          Mise en Œuvre &amp; <span className="text-[#C8A97E]">Difficultés Rencontrées</span>
        </motion.h2>

        <div className="grid grid-cols-2 gap-8">
          {/* Process BA13 */}
          <div>
            <motion.h3 className="text-[#2C2820] text-sm font-bold mb-4 flex items-center gap-2" {...up(0.28)}>
              <span className="w-5 h-0.5 bg-[#C8A97E] inline-block" />
              Processus de pose des cloisons BA13
            </motion.h3>
            <div className="grid grid-cols-2 gap-2">
              {steps.map((s, i) => (
                <motion.div
                  key={s.num}
                  className="bg-white border border-[#EDE6D8] rounded-lg p-3 flex gap-3"
                  {...up(0.32 + i * 0.06)}
                >
                  <span className="text-[#C8A97E] font-mono font-bold text-sm shrink-0">{s.num}.</span>
                  <div>
                    <div className="text-[#2C2820] text-xs font-semibold">{s.title}</div>
                    <div className="text-[#7A6A55] text-[10px] mt-0.5">{s.detail}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Difficulties */}
          <div>
            <motion.h3 className="text-[#2C2820] text-sm font-bold mb-4 flex items-center gap-2" {...up(0.28)}>
              <span className="w-5 h-0.5 bg-[#C8A97E] inline-block" />
              Difficultés &amp; solutions adoptées
            </motion.h3>
            <div className="flex flex-col gap-3">
              {difficulties.map((d, i) => (
                <motion.div
                  key={i}
                  className="bg-white border border-[#EDE6D8] rounded-lg p-3"
                  {...up(0.34 + i * 0.08)}
                >
                  <div className="flex items-start gap-2 mb-1.5">
                    <span className="text-[#E07A5F] text-xs font-bold shrink-0 mt-0.5">⚠</span>
                    <span className="text-[#2C2820] text-xs font-semibold">{d.prob}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#81B29A] text-xs font-bold shrink-0 mt-0.5">✓</span>
                    <span className="text-[#4A3E30] text-xs">{d.sol}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-4 border border-[#EDE6D8] bg-white rounded-lg p-3"
              {...up(0.85)}
            >
              <div className="text-[#C8A97E] text-[10px] tracking-widest uppercase mb-1.5">Contrôle qualité — 3 niveaux</div>
              <div className="text-[#4A3E30] text-xs leading-relaxed">
                <strong>Autocontrôle</strong> sous-traitant · <strong>Contrôle SGTM</strong> (visites inopinées, FNC) · <strong>Contrôle extérieur</strong> SOCOTEC & JESA
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 text-[#D0C5B0] text-xs font-mono tracking-widest">06 / 09</div>
    </div>
  );
}