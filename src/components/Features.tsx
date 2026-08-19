"use client";

import { motion } from "framer-motion";
import { Wind, Weight, VolumeX } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    icon: Wind,
    title: "Aerodynamic Stillness",
    description:
      "Crafted from carbon-fiber threaded silk that wraps seamlessly to your body\u2019s contours, eliminating tossing and turning.",
  },
  {
    icon: Weight,
    title: "Gravity Engine",
    description:
      "Utilizing high-density glass microbeads distributed with pinpoint precision to ground your nervous system.",
  },
  {
    icon: VolumeX,
    title: "Whisper-Quiet Exhaustion",
    description:
      "Advanced acoustic-dampening layers block out the noise of the fast-paced world.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export default function Features() {
  return (
    <section
      id="features"
      className="relative py-24 md:py-32 lg:py-40"
    >
      {/* Section divider gradient */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-charcoal-light to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-scuderia uppercase">
            Performance Specs
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Engineered for Rest
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-muted md:text-lg">
            Every thread, every gram, every layer — obsessively calibrated for
            the deepest sleep of your life.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 md:mt-20 md:grid-cols-3 md:gap-8"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                variants={cardVariants}
                className="group relative overflow-hidden rounded-2xl border border-charcoal-light bg-charcoal/40 p-8 backdrop-blur-sm transition-all duration-700 hover:border-scuderia/30 hover:bg-charcoal/60 md:p-10"
              >
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-scuderia/0 blur-[60px] transition-all duration-700 group-hover:bg-scuderia/8"
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-scuderia/10 text-scuderia transition-colors duration-500 group-hover:bg-scuderia/20">
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-muted md:text-base">
                    {feature.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
