import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.65, ease: EASE },
});

function LogoBox({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-20 h-20 border-2 border-dashed border-[#B8A88A] rounded-lg flex items-center justify-center">
        <span className="text-[#B8A88A] text-[10px] tracking-widest uppercase text-center leading-tight px-1 whitespace-pre-line">
          {label}
        </span>
      </div>
      <span className="text-[#9B8B70] text-[10px] tracking-wider uppercase">{sub}</span>
    </div>
  );
}

export default function Slide1() {
  return (
    <div className="slide bg-[#FAF8F4] flex flex-col items-center justify-center relative overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C8A97E] via-[#D4A853] to-[#C8A97E]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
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

      <motion.div className="absolute top-8 right-8 text-right" {...reveal(1.0)}>
        <div className="text-[#C8A97E] text-xs tracking-[0.35em] uppercase">Rapport de Stage</div>
        <div className="text-[#ABABAB] text-xs tracking-wider mt-0.5">2025 – 2026</div>
      </motion.div>

      <motion.div className="flex items-center gap-10 mb-10" {...reveal(0.2)}>
        <LogoBox label={"EST\nOujda"} sub="École" />
        <div className="w-px h-14 bg-[#E0D5C5]" />
        <LogoBox label="SGTM" sub="Entreprise" />
        <div className="w-px h-14 bg-[#E0D5C5]" />
        <LogoBox label="UM6P" sub="Université" />
      </motion.div>

      <div className="max-w-3xl text-center px-8">
        <motion.p className="text-[#C8A97E] text-xs tracking-[0.45em] uppercase mb-4" {...reveal(0.35)}>
          Génie Civil · Efficacité Énergétique
        </motion.p>

        <motion.h1
          className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold text-[#2C2820] leading-[1.08] mb-4"
          {...reveal(0.5)}
        >
          Contribution du <span className="text-[#C8A97E]">Second Œuvre</span>
          <br />à la Performance Énergétique
          <br />
          <span className="text-[#7A6A55] text-[0.65em] font-normal">d'un Pôle Académique</span>
        </motion.h1>

        <motion.div
          className="w-20 h-0.5 bg-[#C8A97E] mx-auto my-5"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          style={{ transformOrigin: "center" }}
        />

        <motion.p className="text-[#7A6A55] text-base" {...reveal(0.85)}>
          Bâtiment académique <span className="text-[#C8A97E] font-semibold">Q1</span> · Campus UM6P · Ben Guérir
        </motion.p>

        <motion.div className="mt-6 flex items-center justify-center gap-6 text-sm flex-wrap" {...reveal(1.0)}>
          <div>
            <span className="text-[#ABABAB] text-xs uppercase tracking-wider">Réalisé par</span>
            <p className="text-[#2C2820] font-semibold mt-0.5">Lehda Redwane</p>
          </div>
          <div className="w-px h-8 bg-[#E0D5C5]" />
          <div>
            <span className="text-[#ABABAB] text-xs uppercase tracking-wider">Encadrant entreprise</span>
            <p className="text-[#2C2820] font-semibold mt-0.5">M. Maataoui Azzedine · SGTM</p>
          </div>
          <div className="w-px h-8 bg-[#E0D5C5]" />
          <div>
            <span className="text-[#ABABAB] text-xs uppercase tracking-wider">Encadrant école</span>
            <p className="text-[#2C2820] font-semibold mt-0.5">M. Amraqui Mohammed · EST Oujda</p>
          </div>
        </motion.div>

        <motion.p className="mt-5 text-[#ABABAB] text-xs" {...reveal(1.15)}>
          Soutenu le 15/06/2026 · EST Oujda
        </motion.p>
      </div>

      <div className="absolute bottom-6 right-8 text-[#D0C5B0] text-xs font-mono tracking-widest">01 / 09</div>
    </div>
  );
}