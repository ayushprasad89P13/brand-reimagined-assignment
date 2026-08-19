"use client";

import { motion } from "framer-motion";

const FOOTER_LINKS = [
  { label: "The Pit Stop (FAQ)", href: "#" },
  { label: "Warranty", href: "#" },
  { label: "Unsubscribe from Speed", href: "#" },
] as const;

export default function Footer() {
  return (
    <footer className="relative border-t border-charcoal-light/50 bg-charcoal/20">
      {/* Decorative top gradient line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-scuderia/30 to-transparent"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl px-6 py-12 lg:px-8 md:py-16"
      >
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#"
              className="group inline-flex items-center gap-2"
            >
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-scuderia transition-transform duration-500 group-hover:scale-125" />
              <span className="font-serif text-lg font-medium italic text-foreground">
                Slow Ferrari
              </span>
            </a>
            <p className="mt-2 text-sm text-zinc-subtle">
              Because rushing is overrated.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-muted transition-colors duration-300 hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom copyright */}
        <div className="mt-10 border-t border-charcoal-light/30 pt-6 text-center md:mt-12">
          <p className="text-xs text-zinc-subtle">
            &copy; 2026 The Slow Ferrari. Because rushing is overrated.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
