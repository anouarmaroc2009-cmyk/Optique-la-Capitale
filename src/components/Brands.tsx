"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const brands = [
  { name: "Dior", logo: "/logos/dior.svg", tag: "L'élégance française" },
  { name: "Tom Ford", logo: "/logos/tom-ford.svg", tag: "Le luxe contemporain" },
  { name: "Ray-Ban", logo: "/logos/ray-ban.svg", tag: "L'icône intemporelle" },
  { name: "Jimmy Choo", logo: "/logos/jimmy-choo.svg", tag: "Le glamour moderne" },
  { name: "David Beckham", logo: "/logos/david-beckham.svg", tag: "Le style britannique" },
  { name: "Silhouette", logo: "/logos/silhouette.svg", tag: "La légèreté autrichienne" },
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
              <div className="relative z-10 h-16 flex items-center justify-center px-4">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={200}
                  height={60}
                  className="max-h-14 w-auto opacity-40 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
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
