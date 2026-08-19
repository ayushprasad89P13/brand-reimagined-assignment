# 🏎️ The Slow Ferrari

**Reimagining high-speed performance as ultra-premium stillness.**

> *Zero to Sleep in 3.2 Seconds.*

---

## 📋 Project Overview

This project is a **Frontend Development Assessment** exploring brand inversion as a creative design exercise. The challenge: take a globally iconic brand famous for one extreme and reimagine it as its **exact opposite**.

**Original Brand:** Ferrari — synonymous with aggressive speed, loud engines, and adrenaline-fueled racing.

**Reimagined Brand:** The Slow Ferrari — a luxury company that manufactures **ultra-premium weighted blankets** and **sensory-deprivation hammocks**, built on a philosophy of *"Luxurious Slowness,"* absolute stillness, and deep rest.

The result is a fully responsive, single-page landing page designed to **maximize conversion** while maintaining the premium craftsmanship and prestige associated with the original Maranello brand.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) (App Router) | React framework with server/client component architecture |
| [TypeScript](https://www.typescriptlang.org/) | Strict type safety — zero `any` types across the entire codebase |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling with custom design tokens |
| [Framer Motion](https://www.framer.com/motion/) | Deliberate, slow scroll-reveal animations reflecting the brand identity |
| [Lucide React](https://lucide.dev/) | Lightweight SVG icon library |
| [Google Fonts](https://fonts.google.com/) | Inter (body) + Playfair Display (headlines) via `next/font/google` |

---

## ✨ Key Features

### Modular Component Architecture
The landing page is decomposed into **6 focused, reusable components** — each in its own file with clear separation of concerns:

```
src/
├── app/
│   ├── globals.css       → Design system tokens & base styles
│   ├── layout.tsx        → Root layout, fonts, SEO metadata
│   └── page.tsx          → Page composition (server component)
└── components/
    ├── Navbar.tsx         → Sticky glassmorphism nav with mobile drawer
    ├── Hero.tsx           → Full-viewport hero with dual CTAs
    ├── Features.tsx       → 3-column feature card grid
    ├── Testimonials.tsx   → Social proof blockquotes
    ├── CallToAction.tsx   → Email waitlist form with trust badges
    └── Footer.tsx         → Brand footer with navigation
```

### Mobile-First Responsive Design
- Flawless rendering across mobile, tablet, and desktop viewports
- Zero horizontal scroll overflow
- Responsive typography scaling (`text-5xl` → `lg:text-8xl`)
- Stacked → grid layout transitions at `md:` and `lg:` breakpoints

### Accessibility (WCAG)
- Semantic HTML5 elements (`<section>`, `<article>`, `<nav>`, `<blockquote>`, `<cite>`, `<footer>`)
- State-aware `aria-label` and `aria-expanded` on the mobile navigation toggle
- `aria-hidden="true"` on all decorative elements (icons, gradients, scroll hints)
- Screen-reader-only labels (`sr-only`) on form inputs
- Proper heading hierarchy (`<h1>` → `<h2>` → `<h3>`)

### Performance-Optimized Animations
- All scroll-triggered animations use `viewport={{ once: true, amount: 0.2 }}` — animations fire **once** when 20% of the element enters the viewport, never re-triggering on scroll-back
- Deliberate, slow easing curves (`duration: 1.0–1.2s`, cubic-bezier `[0.22, 1, 0.36, 1]`) to embody the brand philosophy
- Staggered children animations for card grids
- `AnimatePresence` for smooth mobile menu mount/unmount

### Dark Mode Luxury Design Language
- Matte black (`#09090b`) base with charcoal card surfaces
- Signature *Scuderia Red* (`#dc2626`) used with surgical restraint — only on CTAs, accent dots, and highlights
- Custom scrollbar styling
- Subtle radial gradient glows and grid patterns for depth

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/ayushprasad89P13/brand-reimagined-assignment.git

# Navigate to the project directory
cd brand-reimagined-assignment/slow-ferrari

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **[http://localhost:3000](http://localhost:3000)**.

### Production Build

```bash
# Lint the codebase
npm run lint

# Create an optimized production build
npm run build

# Start the production server
npm start
```

---

## 📁 Project Structure

```
slow-ferrari/
├── public/                → Static assets (empty — no boilerplate)
├── src/
│   ├── app/               → Next.js App Router pages & global styles
│   └── components/        → Reusable React components
├── eslint.config.mjs      → ESLint configuration (Next.js + TypeScript)
├── next.config.ts         → Next.js configuration
├── postcss.config.mjs     → PostCSS configuration for Tailwind
├── tailwind.config.ts     → Tailwind CSS configuration (if applicable)
├── tsconfig.json          → TypeScript configuration
└── package.json           → Dependencies and scripts
```

---

## ✅ Quality Assurance

| Check | Status |
|---|---|
| `npm run lint` | ✅ Zero warnings, zero errors |
| `npm run build` | ✅ Compiled successfully, all pages statically prerendered |
| TypeScript strict mode | ✅ Zero type errors |
| Unused imports / variables | ✅ None |
| `console.log` statements | ✅ None |
| `any` types | ✅ None |

---

## 📄 License

This project was created as a frontend development assessment. All brand references are satirical and used for creative/educational purposes only.

---

<p align="center">
  <em>© 2026 The Slow Ferrari. Because rushing is overrated.</em>
</p>
