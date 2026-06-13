import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: EASE },
});
const fromLeft = (delay = 0) => ({
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { delay, duration: 0.55, ease: EASE },
});

const cards = [
  {
    num: "01",
    title: "Cadre du stage",
    desc: "Stage au sein de SGTM sur le chantier du bâtiment académique Q1 de l'UM6P à Ben Guérir — en phase de second œuvre avancé, gros œuvre achevé.",
  },
  {
    num: "02",
    title: "Problématique",
    desc: "Comment coordonner efficacement les corps d'état tout en garantissant une performance énergétique conforme au RTCM (zone H3) ?",
  },
  {
    num: "03",
    title: "Objectifs du rapport",
    desc: "Présenter le cadre organisationnel, décrire les travaux de second œuvre, analyser leur lien avec la performance énergétique et formuler des recommandations.",
  },
  {
    num: "04",
    title: "Méthodologie",
    desc: "Observation directe quotidienne · Analyse documentaire (plans, DTU, fiches techniques) · Synthèse critique confrontant terrain et réglementation.",
  },
];

const plan = [
  { ch: "Ch. 1", label: "Présentation de la SGTM & du projet Q1" },
  { ch: "Ch. 2", label: "Généralités second œuvre & efficacité énergétique" },
  { ch: "Ch. 3", label: "Suivi des travaux sur chantier" },
  { ch: "Ch. 4", label: "Analyse de la contribution à la performance énergétique" },
];

export default function Slide2() {
  return (
    <div className="slide bg-white flex flex-col justify-center relative overflow-hidden">
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 bg-[#C8A97E]"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.9 }}
        style={{ transformOrigin: "top" }}
      />

      <div className="relative z-10 px-16 py-10">
        <motion.span className="text-[#C8A97E] text-xs tracking-[0.4em] uppercase mb-3 block" {...up(0.1)}>
          Introduction
        </motion.span>
        <motion.h2
          className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold text-[#2C2820] leading-tight mb-6"
          {...up(0.2)}
        >
          Contexte &amp; <span className="text-[#C8A97E]">Objectifs</span>
        </motion.h2>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 grid grid-cols-2 gap-4">
            {cards.map((o, i) => (
              <motion.div
                key={o.num}
                className="border border-[#EDE6D8] bg-[#FAF8F4] p-5 rounded-lg"
                {...up(0.25 + i * 0.1)}
              >
                <span className="text-[#D0C5B0] font-display text-2xl font-bold block mb-2">{o.num}</span>
                <h3 className="text-[#2C2820] text-sm font-semibold mb-1.5">{o.title}</h3>
                <p className="text-[#4A3E30] text-xs leading-relaxed">{o.desc}</p>
              </motion.div>
            ))}
          </div>

          <div>
            <motion.h3 className="text-[#C8A97E] text-xs tracking-[0.3em] uppercase mb-4" {...up(0.3)}>
              Plan du rapport
            </motion.h3>
            <div className="flex flex-col gap-3">
              {plan.map((p, i) => (
                <motion.div
                  key={p.ch}
                  className="flex items-start gap-3 border-b border-[#EDE6D8] pb-3"
                  {...fromLeft(0.35 + i * 0.08)}
                >
                  <span className="text-[#C8A97E] text-xs font-mono font-bold w-10 shrink-0 pt-0.5">{p.ch}</span>
                  <span className="text-[#2C2820] text-sm leading-snug">{p.label}</span>
                </motion.div>
              ))}
            </div>

            <motion.div className="mt-5 bg-[#FAF8F4] border border-[#EDE6D8] rounded-lg p-4" {...up(0.75)}>
              <div className="text-[#C8A97E] text-[10px] tracking-widest uppercase mb-2">Intervenants clés</div>
              {[
                ["MOA", "UM6P"],
                ["MOD", "JESA"],
                ["Entreprise", "SGTM"],
                ["BET", "ATOMAS"],
                ["Architecte", "Bofil Arquitectura"],
                ["Contrôle", "SOCOTEC · SEPSI"],
              ].map(([k, v]) => (
                <div key={k} className="text-[#2C2820] text-xs mb-0.5">
                  <span className="font-semibold">{k} :</span> {v}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 text-[#D0C5B0] text-xs font-mono tracking-widest">02 / 09</div>
    </div>
  );
}