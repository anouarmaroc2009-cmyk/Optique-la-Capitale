"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Connexion Smartphone",
    desc: "Connectez vos aides auditives directement à votre téléphone pour un contrôle total.",
  },
  {
    title: "Recharge Sans Fil",
    desc: "Fini les piles — une recharge simple et pratique pour une utilisation en toute sérénité.",
  },
  {
    title: "M&RIE",
    desc: "Microphone intégré dans l'oreille pour une expérience d'écoute naturelle et immersive.",
  },
];

export default function Resound() {
  return (
    <section id="resound" className="relative py-28 md:py-36 px-6">
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-3/4" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-resound tracking-[0.3em] uppercase text-sm mb-4 font-medium">
            L&apos;Innovation Auditive
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-ivory mb-6">
            <span className="text-resound">ReSound</span> — Le Son de la
            Qualité
          </h2>
          <p className="text-ivory/50 max-w-2xl mx-auto text-lg leading-relaxed">
            Une référence mondiale en matière d&apos;aides auditives, alliant
            performance sonore, design discret et technologie intelligente pour
            une expérience d&apos;écoute naturelle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="glass-light rounded-sm p-8 md:p-10 hover:border-resound/30 transition-colors duration-500"
              style={{ border: "1px solid rgba(0, 102, 161, 0.1)" }}
            >
              <h3 className="font-display text-xl md:text-2xl text-ivory mb-4">
                {feature.title}
              </h3>
              <p className="text-ivory/50 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-ivory/60 text-lg leading-relaxed">
            Redécouvrez les sons de votre quotidien avec clarté, confiance… et
            style. Même dans les environnements les plus bruyants.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
