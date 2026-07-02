"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import FloatingRow from "./FloatingRow";

const types = [
  {
    title: "Souples",
    desc: "Discrètes, confortables, idéales au quotidien. Une adaptation rapide pour une vision naturelle.",
    icon: "◌",
  },
  {
    title: "Rigides",
    desc: "Haute précision, durables, pour corrections spécifiques. Une qualité optique exceptionnelle.",
    icon: "◈",
  },
  {
    title: "Colorées",
    desc: "Pour sublimer ou transformer votre regard, avec ou sans correction. Un choix de teintes variées.",
    icon: "◉",
  },
];

const features = [
  "Hydratation 24h",
  "UV400 protection",
  "Anti-buée",
  "Confort nocturne",
  "Perméabilité O₂",
  "Dépôt protéines",
  "Remplacement 1 mois",
  "Astigmatisme",
];

const featureRow = [...features, ...features];

export default function Lentilles() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const gridOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.12, 0.12, 0]);
  const holoX = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const holoOpacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 0.8]);

  return (
    <section id="lentilles" ref={sectionRef} className="relative py-28 md:py-36 px-6 overflow-hidden">
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-3/4" />

      <motion.div
        className="absolute inset-0 grid-overlay pointer-events-none"
        style={{ opacity: gridOpacity }}
      />

      <motion.div
        className="absolute top-20 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-[120px] pointer-events-none"
        style={{ x: holoX, opacity: holoOpacity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-400 tracking-[0.3em] uppercase text-sm mb-4 font-medium">
            Confort au Quotidien
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-ivory mb-6">
            Lentilles de <span className="holo-text">Contact</span>
          </h2>
          <p className="text-ivory/50 max-w-xl mx-auto text-lg leading-relaxed">
            Une vision sur mesure pour chaque regard. Notre équipe qualifiée vous
            accompagne dans le choix, l&apos;adaptation et l&apos;entretien de
            vos lentilles.
          </p>
        </motion.div>

        <FloatingRow items={types} speed={30} direction="left" />
        <FloatingRow items={types} speed={38} direction="right" />

        <motion.div
          className="mt-16 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="flex gap-3 animate-marquee">
            {featureRow.map((feat, i) => (
              <span
                key={i}
                className="flex-shrink-0 px-4 py-2 text-xs tracking-widest uppercase text-gold-400/60 border border-gold-400/10 rounded-sm"
              >
                {feat}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-ivory/40 text-sm tracking-wide">
            Sécurité, confort et efficacité — une vision parfaite, pensée pour vous
          </p>
        </motion.div>
      </div>
    </section>
  );
}
