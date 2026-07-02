"use client";

import { motion } from "framer-motion";

const types = [
  {
    title: "Souples",
    desc: "Discrètes, confortables, idéales au quotidien. Une adaptation rapide pour une vision naturelle.",
  },
  {
    title: "Rigides",
    desc: "Haute précision, durables, pour corrections spécifiques. Une qualité optique exceptionnelle.",
  },
  {
    title: "Colorées",
    desc: "Pour sublimer ou transformer votre regard, avec ou sans correction. Un choix de teintes variées.",
  },
];

export default function Lentilles() {
  return (
    <section id="lentilles" className="relative py-28 md:py-36 px-6">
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
            Confort au Quotidien
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-ivory mb-6">
            Lentilles de <span className="gold-gradient">Contact</span>
          </h2>
          <p className="text-ivory/50 max-w-xl mx-auto text-lg leading-relaxed">
            Une vision sur mesure pour chaque regard. Notre équipe qualifiée vous
            accompagne dans le choix, l&apos;adaptation et l&apos;entretien de
            vos lentilles.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {types.map((type, i) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group relative overflow-hidden rounded-sm"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative glass-light p-8 md:p-10">
                <span className="font-display text-2xl text-gold-400 mb-3 block">
                  {String.fromCharCode(8226).repeat(3)}
                </span>
                <h3 className="font-display text-xl md:text-2xl text-ivory mb-4">
                  {type.title}
                </h3>
                <p className="text-ivory/50 leading-relaxed">{type.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-ivory/40 text-sm tracking-wide">
            Sécurité, confort et efficacité — une vision parfaite, pensée pour vous
          </p>
        </motion.div>
      </div>
    </section>
  );
}
