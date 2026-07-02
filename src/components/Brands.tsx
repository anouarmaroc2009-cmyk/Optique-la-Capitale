"use client";

import { motion } from "framer-motion";

const brands = [
  { name: "Dior", tag: "L'élégance française" },
  { name: "Tom Ford", tag: "Le luxe contemporain" },
  { name: "Ray-Ban", tag: "L'icône intemporelle" },
  { name: "Jimmy Choo", tag: "Le glamour moderne" },
  { name: "David Beckham", tag: "Le style britannique" },
  { name: "Silhouette", tag: "La légèreté autrichienne" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Brands() {
  return (
    <section id="marques" className="relative py-28 md:py-36 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-gold-400 tracking-[0.3em] uppercase text-sm mb-4 font-medium">
            Revendeur Agréé
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-ivory mb-6">
            Nos Marques <span className="gold-gradient">d&apos;Exception</span>
          </h2>
          <p className="text-ivory/50 max-w-xl mx-auto text-lg leading-relaxed">
            Des collections certifiées, alliant luxe, design et confort visuel.
            L&apos;élégance authentique, avec la garantie de l&apos;origine.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        >
          {brands.map((brand) => (
            <motion.div
              key={brand.name}
              variants={itemVariants}
              className="group relative glass-light rounded-sm p-8 md:p-10 text-center hover:bg-gold-400/5 transition-all duration-500 cursor-default"
            >
              <div className="absolute inset-0 rounded-sm bg-gradient-to-b from-gold-400/0 via-gold-400/0 to-gold-400/0 group-hover:via-gold-400/5 group-hover:to-gold-400/10 transition-all duration-500" />
              <h3 className="font-display text-xl md:text-2xl text-ivory group-hover:text-gold-400 transition-colors duration-500 relative z-10">
                {brand.name}
              </h3>
              <p className="text-ivory/40 text-xs md:text-sm mt-2 tracking-wide uppercase relative z-10">
                {brand.tag}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center text-ivory/40 text-sm mt-12 tracking-wide"
        >
          Et bien d&apos;autres marques disponibles en boutique
        </motion.p>
      </div>
    </section>
  );
}
