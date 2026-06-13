import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.65, ease: EASE },
});

const takeaways = [
  {
    icon: "🔧",
    title: "Technique",
    body: "Maîtrise complète des corps d'état du second œuvre : BA13, faux plafonds, CVC, électricité, incendie. Chaque lot obéit à des DTU précis — leur interaction est la vraie complexité.",
  },
  {
    icon: "⚡",
    title: "Énergétique",
    body: "Le second œuvre conditionne la performance thermique globale. U paroi ≈ 0,63 W/m²·K < Umax RTCM (0,80) grâce au doublage laine de roche. Températures intérieures maintenues 22 – 26 °C.",
  },
  {
    icon: "🗂️",
    title: "Organisationnel",
    body: "La coordination multi-corps d'état, la gestion des FNC, le BIM et les réunions hebdomadaires sont des compétences transversales essentielles à l'ingénieur de chantier.",
  },
];

export default function Slide9() {
  return (
    <div className="slide bg-[#FAF8F4] flex flex-col items-center justify-center relative overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8A97E] via-[#D4A853] to-[#C8A97E]"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, ease: "easeInOut" as const }}
        style={{ transformOrigin: "left" }}
      />

      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(140,110,70,1) 1px, transparent 1px)",
          backgroundSize: "100% 80px",
        }}
      />

      <div className="relative z-10 max-w-4xl w-full px-16">
        <motion.span className="text-[#C8A97E] text-xs tracking-[0.45em] uppercase mb-4 block text-center" {...up(0.1)}>
          Conclusion Générale
        </motion.span>

        <motion.h2
          className="font-display text-[clamp(2rem,4vw,3.2rem)] font-bold text-[#2C2820] text-center leading-tight mb-3"
          {...up(0.2)}
        >
          L'ingénieur de chantier :{" "}
          <span className="text-[#C8A97E]">coordinateur de compétences</span>
        </motion.h2>

        <motion.div className="w-20 h-0.5 bg-[#C8A97E] mx-auto mb-8" {...up(0.3)} />

        <div className="grid grid-cols-3 gap-5 mb-7">
          {takeaways.map((t, i) => (
            <motion.div
              key={t.title}
              className="bg-white border border-[#EDE6D8] rounded-xl p-5"
              {...up(0.35 + i * 0.12)}
            >
              <div className="text-3xl mb-3">{t.icon}</div>
              <h3 className="text-[#2C2820] text-sm font-bold mb-2">{t.title}</h3>
              <p className="text-[#4A3E30] text-xs leading-relaxed">{t.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="border border-[#C8A97E] bg-[#FBF6EE] rounded-xl px-6 py-4 text-center"
          {...up(0.72)}
        >
          <p className="text-[#2C2820] text-sm leading-relaxed">
            Sa valeur ajoutée réside dans sa capacité à <strong>mobiliser les bons référentiels techniques</strong>,
            à <strong>anticiper les conflits d'interface</strong> et à maintenir le cap sur les objectifs de{" "}
            <strong>qualité, délai, coût et performance énergétique</strong> face aux aléas inévitables de tout grand chantier.
          </p>
        </motion.div>

        <motion.div className="mt-6 text-center" {...up(0.85)}>
          <p className="text-[#ABABAB] text-xs tracking-wider">
            Stage SGTM · Bâtiment Q1 – UM6P Ben Guérir · Lehda Redwane · 2025–2026
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-6 right-8 text-[#D0C5B0] text-xs font-mono tracking-widest">09 / 09</div>
    </div>
  );
}