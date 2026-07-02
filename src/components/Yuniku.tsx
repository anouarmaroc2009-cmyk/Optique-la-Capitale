"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import FloatingRow from "./FloatingRow";

const steps = [
  {
    step: "01",
    title: "Scan 3D",
    desc: "Votre visage est analysé en quelques secondes par notre scanner de dernière génération.",
    icon: "⟐",
  },
  {
    step: "02",
    title: "Conception Intelligente",
    desc: "Le système calcule l'emplacement idéal des verres et ajuste la monture au micron près.",
    icon: "◇",
  },
  {
    step: "03",
    title: "Impression 3D",
    desc: "Votre monture unique est imprimée sur mesure selon votre morphologie faciale.",
    icon: "○",
  },
];

const specs = [
  "Précision micron",
  "Titane hybride",
  "Scan facial 360°",
  "AI morphing",
  "Poids 8g",
  "Bio-acétate",
  "10 000 combinaisons",
  "Livraison 72h",
];

const specList = [...specs, ...specs];

export default function Yuniku() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const gridOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.15, 0.15, 0]);

  return (
    <section id="yuniku" ref={sectionRef} className="relative py-28 md:py-36 px-6 overflow-hidden">
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-3/4" />

      <motion.div
        className="absolute inset-0 grid-overlay pointer-events-none"
        style={{ opacity: gridOpacity }}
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
            Pionnier au Maroc & en Afrique
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-ivory mb-6">
            Yuniku — La Révolution{" "}
            <span className="holo-text">Lunetterie 3D</span>
          </h2>
          <p className="text-ivory/50 max-w-2xl mx-auto text-lg leading-relaxed">
            Bien plus que des lunettes : une expérience optique sur-mesure, où
            chaque monture est conçue à partir de votre morphologie faciale, de
            votre correction visuelle et de votre style de vie.
          </p>
        </motion.div>

        <FloatingRow items={steps} speed={28} direction="left" />
        <FloatingRow items={steps} speed={35} direction="right" />

        <motion.div
          className="mt-16 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="flex gap-3 animate-marquee">
            {specList.map((spec, i) => (
              <span
                key={i}
                className="flex-shrink-0 px-4 py-2 text-xs tracking-widest uppercase text-gold-400/60 border border-gold-400/10 rounded-sm"
              >
                {spec}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-ivory/60 text-lg italic font-display max-w-2xl mx-auto leading-relaxed">
            &ldquo;Avec Yuniku, vous ne choisissez pas vos lunettes. Ce sont vos lunettes qui sont créées pour vous.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
