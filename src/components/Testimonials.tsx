"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I used to live life in the fast lane. Now, the Slow Ferrari blanket is the only thing that gets my heart rate down.",
    author: "Anonymous",
    role: "Former F1 Driver",
  },
  {
    quote:
      "The craftsmanship of a hypercar, applied to a Tuesday afternoon nap. Unbelievable.",
    author: "Editorial Review",
    role: "Sleep Tech Magazine",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 lg:py-40"
    >
      {/* Section divider */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-charcoal-light to-transparent"
        aria-hidden="true"
      />

      {/* Background accent */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/2 rounded-full bg-scuderia/3 blur-[150px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-scuderia uppercase">
            Pit Lane Reviews
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            What They&apos;re Saying
          </h2>
        </motion.div>

        {/* Testimonial Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-8"
        >
          {TESTIMONIALS.map((testimonial) => (
            <motion.blockquote
              key={testimonial.role}
              variants={cardVariants}
              className="group relative overflow-hidden rounded-2xl border border-charcoal-light bg-charcoal/30 p-8 backdrop-blur-sm transition-all duration-700 hover:border-charcoal-light/80 md:p-10"
            >
              {/* Large decorative quote */}
              <Quote
                size={48}
                className="absolute right-6 top-6 text-charcoal-light/50 transition-colors duration-700 group-hover:text-scuderia/15"
                strokeWidth={1}
                aria-hidden="true"
              />

              <div className="relative">
                {/* Red accent line */}
                <div className="mb-6 h-px w-12 bg-scuderia" aria-hidden="true" />

                <p className="font-serif text-lg leading-relaxed text-foreground/90 italic md:text-xl">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                <footer className="mt-6 flex items-center gap-3">
                  {/* Avatar placeholder dot */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal-light">
                    <span className="text-xs font-semibold text-zinc-muted">
                      {testimonial.author[0]}
                    </span>
                  </div>
                  <div>
                    <cite className="block text-sm font-semibold not-italic text-foreground">
                      {testimonial.author}
                    </cite>
                    <span className="text-xs text-zinc-subtle">
                      {testimonial.role}
                    </span>
                  </div>
                </footer>
              </div>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
