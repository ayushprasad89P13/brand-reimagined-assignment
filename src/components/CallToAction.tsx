"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Truck, RotateCcw } from "lucide-react";

const TRUST_BADGES = [
  { icon: Shield, label: "2-Year Warranty" },
  { icon: Truck, label: "Free Shipping" },
  { icon: RotateCcw, label: "100-Night Trial" },
] as const;

export default function CallToAction() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="cta"
      className="relative py-24 md:py-32 lg:py-40"
    >
      {/* Section divider */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-charcoal-light to-transparent"
        aria-hidden="true"
      />

      {/* Background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-scuderia/4 blur-[160px]"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-3xl px-6 text-center lg:px-8"
      >
        <span className="text-xs font-semibold tracking-[0.2em] text-scuderia uppercase">
          Limited Production Run
        </span>

        <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Reserve Your Position
          <br />
          <span className="bg-gradient-to-r from-scuderia via-red-400 to-scuderia bg-clip-text text-transparent">
            on the Grid.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-muted md:text-lg">
          Only 4,812 units in the first production run. Join the waitlist to
          secure your V12 Heavyweight Weighted Blanket before they&apos;re gone.
        </p>

        {/* Waitlist Form */}
        <div className="mt-10">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 rounded-full border border-green-500/30 bg-green-500/10 px-6 py-4 text-sm font-medium text-green-400"
            >
              <span className="h-2 w-2 rounded-full bg-green-400" />
              You&apos;re on the grid. We&apos;ll be in touch.
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="cta-email" className="sr-only">
                Email address
              </label>
              <input
                id="cta-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 rounded-full border border-charcoal-light bg-charcoal/60 px-5 py-3.5 text-sm text-foreground placeholder:text-zinc-subtle outline-none transition-all duration-300 focus:border-scuderia/50 focus:ring-2 focus:ring-scuderia/20"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-scuderia px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-scuderia/20 transition-all duration-500 hover:bg-scuderia-dark hover:shadow-scuderia/40"
              >
                Pre-order Now
                <ArrowRight
                  size={16}
                  className="transition-transform duration-500 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </form>
          )}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10"
        >
          {TRUST_BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.label}
                className="flex items-center gap-2 text-xs font-medium text-zinc-subtle md:text-sm"
              >
                <Icon size={16} strokeWidth={1.5} className="text-zinc-muted" aria-hidden="true" />
                {badge.label}
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
