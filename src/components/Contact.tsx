"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-36 px-6">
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
            Prenons Rendez-Vous
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-ivory mb-6">
            <span className="gold-gradient">Contactez</span> Notre Équipe
          </h2>
          <p className="text-ivory/50 max-w-xl mx-auto text-lg leading-relaxed">
            Une question, un devis, un rendez-vous ? Notre équipe est à votre
            écoute pour vous offrir une expérience personnalisée.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="h-[300px] md:h-[350px] glass-light rounded-sm overflow-hidden mb-4">
              <iframe
                src="https://www.google.com/maps?q=34.0171846,-6.8287144&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Optique La Capitale - Rabat"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="glass-light rounded-sm p-3 text-center">
                <p className="text-gold-400 text-[10px] uppercase tracking-widest mb-1">Adresse</p>
                <p className="text-ivory/70 text-xs">Rabat, Maroc</p>
              </div>
              <div className="glass-light rounded-sm p-3 text-center">
                <p className="text-gold-400 text-[10px] uppercase tracking-widest mb-1">Téléphone</p>
                <p className="text-ivory/70 text-xs">+212 XXX XXX XXX</p>
              </div>
              <div className="glass-light rounded-sm p-3 text-center">
                <p className="text-gold-400 text-[10px] uppercase tracking-widest mb-1">Email</p>
                <p className="text-ivory/70 text-xs">contact@optiquelacapitale.ma</p>
              </div>
              <div className="glass-light rounded-sm p-3 text-center">
                <p className="text-gold-400 text-[10px] uppercase tracking-widest mb-1">Horaires</p>
                <p className="text-ivory/70 text-xs">Lun-Sam 9h–19h</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="glass-light rounded-sm p-8"
          >
            <h3 className="font-display text-xl text-ivory mb-6">
              Envoyez-nous un message
            </h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Nom & Prénom"
                className="w-full bg-ebony/50 border border-gold-400/10 rounded-sm px-4 py-3 text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-gold-400/40 transition-colors text-sm"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-ebony/50 border border-gold-400/10 rounded-sm px-4 py-3 text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-gold-400/40 transition-colors text-sm"
              />
              <input
                type="tel"
                placeholder="Téléphone"
                className="w-full bg-ebony/50 border border-gold-400/10 rounded-sm px-4 py-3 text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-gold-400/40 transition-colors text-sm"
              />
              <textarea
                rows={4}
                placeholder="Votre message..."
                className="w-full bg-ebony/50 border border-gold-400/10 rounded-sm px-4 py-3 text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-gold-400/40 transition-colors text-sm resize-none"
              />
              <button
                type="submit"
                className="w-full bg-gold-600 hover:bg-gold-500 text-ebony font-semibold py-3 px-6 rounded-sm transition-all duration-300 uppercase tracking-wider text-sm"
              >
                Envoyer
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
