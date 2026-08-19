"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.4,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
    >
      {/* Background radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-scuderia/5 blur-[120px] md:h-[800px] md:w-[800px]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-charcoal-light to-transparent" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-8"
      >
        {/* Overline badge */}
        <motion.div variants={fadeUpVariants} className="mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-charcoal-light bg-charcoal/60 px-4 py-1.5 text-xs font-medium tracking-widest text-zinc-muted uppercase backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-scuderia animate-pulse" />
            Engineered in Maranello
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUpVariants}
          className="font-serif text-5xl leading-[1.08] font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Zero to Sleep
          <br />
          <span className="bg-gradient-to-r from-scuderia via-red-400 to-scuderia bg-clip-text text-transparent">
            in 3.2 Seconds.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUpVariants}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-muted sm:text-lg md:mt-8 md:text-xl"
        >
          The Slow Ferrari Weighted Blanket. Engineered in Maranello for
          absolute stillness. Experience the luxury of never rushing again.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUpVariants}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:mt-12"
        >
          <a
            href="#cta"
            className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-full bg-scuderia px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-scuderia/20 transition-all duration-500 hover:shadow-scuderia/40 sm:w-auto"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-scuderia-dark to-scuderia opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="relative">Pre-order the V12 Heavyweight (Waitlist)</span>
          </a>
          <a
            href="#features"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-charcoal-light bg-charcoal/40 px-8 py-4 text-base font-medium text-zinc-muted backdrop-blur-sm transition-all duration-500 hover:border-zinc-subtle hover:text-foreground sm:w-auto"
          >
            Discover Slowness
            <ChevronDown size={16} className="transition-transform duration-500 group-hover:translate-y-0.5" />
          </a>
        </motion.div>

        {/* Specs bar */}
        <motion.div
          variants={fadeUpVariants}
          className="mx-auto mt-16 grid max-w-lg grid-cols-3 divide-x divide-charcoal-light rounded-2xl border border-charcoal-light bg-charcoal/30 p-4 backdrop-blur-sm md:mt-20"
        >
          {[
            { value: "12kg", label: "Weighted Fill" },
            { value: "100%", label: "Carbon-Silk" },
            { value: "∞", label: "Rest Potential" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 px-2">
              <span className="font-serif text-xl font-semibold text-foreground md:text-2xl">
                {stat.value}
              </span>
              <span className="text-[10px] font-medium tracking-wider text-zinc-subtle uppercase md:text-xs">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-zinc-subtle" />
        </motion.div>
      </motion.div>
    </section>
  );
}
