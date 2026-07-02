"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface FloatingRowProps {
  items: { title: string; desc: string; icon?: string }[];
  speed?: number;
  direction?: "left" | "right";
}

export default function FloatingRow({
  items,
  speed = 25,
  direction = "left",
}: FloatingRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 1], [0.95, 1, 1]);

  const duplicated = [...items, ...items];

  return (
    <div ref={ref} className="relative overflow-hidden py-8">
      <motion.div style={{ opacity, scale }}>
        <div
          className="flex w-max animate-marquee"
          style={{
            animationDuration: `${speed}s`,
            animationDirection: direction === "left" ? "normal" : "reverse",
          }}
        >
          {duplicated.map((item, i) => (
            <div key={i} className="flex-shrink-0 w-[280px] md:w-[340px] mr-6">
              <div className="relative h-full glass-light rounded-sm p-6 border border-gold-400/10 hover:border-gold-400/30 transition-all duration-700 scan-line">
                <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-gold-400/[0.02] to-transparent pointer-events-none" />
                {item.icon && (
                  <span className="text-2xl mb-3 block text-gold-400/60">{item.icon}</span>
                )}
                <h3 className="font-display text-lg text-ivory group-hover:text-gold-400 transition-colors duration-500 mb-2">
                  {item.title}
                </h3>
                <p className="text-ivory/50 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
