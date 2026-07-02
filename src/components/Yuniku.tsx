"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Scan 3D",
    desc: "Votre visage est analysé en quelques secondes par notre scanner de dernière génération.",
  },
  {
    step: "02",
    title: "Conception Intelligente",
    desc: "Le système calcule l'emplacement idéal des verres et ajuste la monture au micron près.",
  },
  {
    step: "03",
    title: "Impression 3D",
    desc: "Votre monture unique est imprimée sur mesure selon votre morphologie faciale.",
  },
];

export default function Yuniku() {
  return (
    <section id="yuniku" className="relative py-28 md:py-36 px-6">
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-3/4" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-gold-400 tracking-[0.3em] uppercase text-sm mb-4 font-medium">
            Pionnier au Maroc & en Afrique
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-ivory mb-6">
            Yuniku — La Révolution de la{" "}
            <span className="gold-gradient">Lunetterie 3D</span>
          </h2>
          <p className="text-ivory/50 max-w-2xl mx-auto text-lg leading-relaxed">
            Bien plus que des lunettes : une expérience optique sur-mesure, où
            chaque monture est conçue à partir de votre morphologie faciale, de
            votre correction visuelle et de votre style de vie.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="relative glass-light rounded-sm p-8 md:p-10"
            >
              <span className="font-display text-5xl md:text-6xl font-bold text-gold-400/20 absolute top-4 right-6">
                {item.step}
              </span>
              <h3 className="font-display text-xl md:text-2xl text-ivory mb-4 relative z-10">
                {item.title}
              </h3>
              <p className="text-ivory/50 leading-relaxed relative z-10">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-ivory/60 text-lg italic font-display max-w-2xl mx-auto leading-relaxed">
            &ldquo;Avec Yuniku, vous ne choisissez pas vos lunettes.
            Ce sont vos lunettes qui sont créées pour vous.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
