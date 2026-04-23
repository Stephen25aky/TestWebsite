import { motion } from 'framer-motion'
import { Layers, Globe, Sparkles } from 'lucide-react'

const services = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Logo Design',
    description: 'Wir entwickeln Markenzeichen, die unvergesslich sind — von der ersten Skizze bis zum fertigen Markensystem.',
  },
  {
    number: '02',
    icon: Globe,
    title: 'Webdesign',
    description: 'Digitale Erlebnisse, die überzeugen und konvertieren. Jede Website wird mit Präzision für Performance und Ästhetik gebaut.',
  },
  {
    number: '03',
    icon: Layers,
    title: 'Branding',
    description: 'Konsistente Markenidentitäten von A bis Z — Farben, Typografie, Bildsprache und Tonalität im Einklang.',
  },
]

export default function Services() {
  return (
    <section id="leistungen" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
      {/* Centered section header — matching Hero badge pattern */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center mb-16"
      >
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-void-accent/10 text-void-accent border border-void-accent/20">
          <Layers size={20} strokeWidth={2} />
        </div>
        <p className="font-grotesk font-medium text-xs text-void-accent tracking-widest uppercase mb-3">
          Leistungen
        </p>
        <h2
          className="font-syne font-bold text-void-text"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
        >
          Was wir tun.
        </h2>
        <p className="font-grotesk text-void-muted text-base mt-4 max-w-lg leading-relaxed">
          Drei Kernleistungen — abgestimmt auf Marken, die langfristig überzeugen wollen.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const Icon = service.icon
          return (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
              className="bg-void-surface border border-void-border hover:border-void-accent/30 transition-colors duration-300 p-8 group rounded-2xl"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-void-bg border border-void-border text-void-accent group-hover:border-void-accent/50 transition-colors duration-300">
                  <Icon size={18} strokeWidth={2} />
                </div>
                <span className="font-syne font-extrabold text-void-accent/15 text-5xl leading-none select-none">
                  {service.number}
                </span>
              </div>
              <h3 className="font-syne font-semibold text-void-text text-xl">
                {service.title}
              </h3>
              <p className="font-grotesk text-void-muted text-sm leading-relaxed mt-3">
                {service.description}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
