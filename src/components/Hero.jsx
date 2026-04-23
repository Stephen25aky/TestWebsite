import { motion } from 'framer-motion'
import { Palette } from 'lucide-react'
import { Marquee } from './ui/Marquee'

const portfolioCards = [
  { title: 'Kova Collective', category: 'Brand Identity', gradient: 'from-[#0d1117] to-[#1a1f2e]', accent: '#00FF88' },
  { title: 'Meridian', category: 'Webdesign', gradient: 'from-[#111118] to-[#1a1a28]', accent: '#6366f1' },
  { title: 'Nordstern', category: 'Logo Design', gradient: 'from-[#0f1a12] to-[#0a0f0b]', accent: '#22c55e' },
  { title: 'Aurum', category: 'Branding', gradient: 'from-[#1a1508] to-[#0f0d05]', accent: '#f59e0b' },
  { title: 'Flux Studio', category: 'Webdesign', gradient: 'from-[#150d1a] to-[#0d0a10]', accent: '#c084fc' },
  { title: 'Solaris', category: 'Brand Identity', gradient: 'from-[#1a1005] to-[#0d0a02]', accent: '#fb923c' },
]

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-void-bg py-12 md:py-24 pt-32">
      {/* Decorative corner SVG — adapted from reference, dark theme version */}
      <svg
        className="absolute right-0 bottom-0 text-void-border pointer-events-none"
        fill="none"
        height="154"
        viewBox="0 0 460 154"
        width="460"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0)">
          <path
            d="M-87.463 458.432C-102.118 348.092 -77.3418 238.841 -15.0744 188.274C57.4129 129.408 180.708 150.071 351.748 341.128C278.246 -374.233 633.954 380.602 548.123 42.7707"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="40"
          />
        </g>
        <defs>
          <clipPath id="clip0">
            <rect fill="white" height="154" width="460" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Centered hero content */}
        <div className="mx-auto mb-16 flex max-w-4xl flex-col items-center px-6 text-center lg:px-0">
          {/* Icon Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-void-accent text-void-bg"
          >
            <Palette size={22} strokeWidth={2} />
          </motion.div>

          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="font-grotesk font-medium text-xs text-void-muted tracking-widest uppercase mb-4"
          >
            Designagentur · Berlin
          </motion.p>

          {/* Heading with decorative SVG behind it */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-6"
          >
            {/* Decorative zigzag SVG behind heading */}
            <svg
              className="absolute -top-3 -right-10 -z-10 w-24 text-void-accent/20"
              fill="currentColor"
              height="86"
              viewBox="0 0 108 86"
              width="108"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M38.8484 16.236L15 43.5793L78.2688 15L18.1218 71L93 34.1172L70.2047 65.2739"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="28"
              />
            </svg>

            <h1
              className="font-syne font-extrabold text-void-text leading-none"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', letterSpacing: '-0.03em' }}
            >
              Wir gestalten Marken,{' '}
              <span className="text-void-accent">die bleiben.</span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="max-w-2xl font-grotesk text-void-muted text-lg leading-relaxed"
          >
            Logos, Websites und Branding — handgefertigt für Marken, die herausstechen wollen.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-6 mt-10"
          >
            <a
              href="#kontakt"
              className="font-grotesk font-medium text-sm bg-void-accent text-void-bg px-8 py-4 hover:opacity-90 transition-opacity duration-200"
            >
              Projekt starten
            </a>
            <a
              href="#arbeiten"
              className="font-grotesk font-medium text-sm text-void-muted hover:text-void-text transition-colors duration-200"
            >
              Arbeiten ansehen →
            </a>
          </motion.div>
        </div>

        {/* Marquee — Portfolio Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="relative w-full"
        >
          {/* Fade edges */}
          <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-32 bg-gradient-to-r from-void-bg to-transparent" />
          <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-32 bg-gradient-to-l from-void-bg to-transparent" />

          <Marquee pauseOnHover>
            {portfolioCards.map((card) => (
              <div
                key={card.title}
                className="group flex w-56 shrink-0 flex-col"
              >
                <div
                  className="relative h-72 w-full overflow-hidden rounded-2xl border border-void-border"
                  style={{ background: `linear-gradient(135deg, ${card.gradient.replace('from-[', '').replace('] to-[', ', ').replace(']', '')})` }}
                >
                  <div
                    className="absolute inset-0 opacity-15 transition-opacity duration-300 group-hover:opacity-30"
                    style={{ background: `radial-gradient(circle at 30% 40%, ${card.accent}, transparent 65%)` }}
                  />
                  <div
                    className="absolute inset-0 opacity-5"
                    style={{
                      backgroundImage: `linear-gradient(${card.accent}44 1px, transparent 1px), linear-gradient(90deg, ${card.accent}44 1px, transparent 1px)`,
                      backgroundSize: '32px 32px',
                    }}
                  />
                  <div className="absolute bottom-0 w-full rounded-b-2xl bg-void-bg/80 backdrop-blur-sm p-3">
                    <h3 className="font-syne font-semibold text-void-text text-sm">{card.title}</h3>
                    <p className="font-grotesk text-void-muted text-xs mt-0.5">{card.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </Marquee>
        </motion.div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="mx-auto mt-20 max-w-2xl px-6 text-center lg:px-0"
        >
          <p className="mb-8 font-syne font-medium text-lg text-void-text leading-relaxed md:text-xl">
            "Void Studio hat unsere Marke komplett neu erfunden. Das Ergebnis hat alle Erwartungen übertroffen."
          </p>
          <div className="flex flex-col items-center gap-3">
            <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-void-border">
              <img
                alt="Lena Wagner"
                className="h-full w-full object-cover"
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face"
              />
            </div>
            <div className="text-center">
              <p className="font-syne font-semibold text-void-text">Lena Wagner</p>
              <p className="font-grotesk text-void-muted text-sm">CEO · Kova Collective</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
