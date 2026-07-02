"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      suppressHydrationWarning
    >
      <div className="absolute inset-0 bg-gradient-to-b from-ebony/40 via-ebony/60 to-ebony z-10" />

      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover max-md:object-contain"
        poster="/images/hero-poster.jpg"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_3FhipavKXNzcnnbO96XuGO1RQUA/hf_20260702_130615_98353f69-c11e-4836-bd56-1899952028fe.mp4"
          type="video/mp4"
        />
      </video>

      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-gold-400 tracking-[0.3em] uppercase text-sm md:text-base mb-6 font-medium"
        >
          Lunetterie & Audioprothèse · Rabat
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-balance leading-tight mb-8"
        >
          <span className="gold-gradient">L&apos;Élégance</span>
          <br />
          <span className="text-ivory">de la Vision</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-ivory/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Distributeur agréé des plus grandes marques de lunettes.
          Pionnier de la lunetterie 3D sur mesure au Maroc et en Afrique.
          Expertise auditive avec ReSound.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#marques"
            className="inline-flex items-center justify-center px-8 py-4 bg-gold-600 hover:bg-gold-500 text-ebony font-semibold rounded-sm transition-all duration-300 uppercase tracking-wider text-sm"
          >
            Découvrir nos marques
          </a>
          <a
            href="#yuniku"
            className="inline-flex items-center justify-center px-8 py-4 border border-gold-400/30 text-gold-400 hover:bg-gold-400/10 rounded-sm transition-all duration-300 uppercase tracking-wider text-sm"
          >
            Yuniku 3D sur mesure
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-gold-400/30 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 bg-gold-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
