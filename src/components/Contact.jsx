import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contact() {
  const [focused, setFocused] = useState(null)

  const fields = [
    { id: 'name', label: 'Name', type: 'text', placeholder: 'Dein Name' },
    { id: 'email', label: 'E-Mail', type: 'email', placeholder: 'deine@email.de' },
  ]

  return (
    <section id="kontakt" className="py-24 md:py-40 px-6 md:px-12 lg:px-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Left: Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-grotesk font-medium text-xs text-void-accent tracking-widest uppercase mb-4">
            Kontakt
          </p>
          <h2
            className="font-syne font-bold text-void-text"
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
          >
            Lass uns{' '}
            <span className="text-void-accent">sprechen.</span>
          </h2>
          <p className="font-grotesk text-void-muted text-lg leading-relaxed mt-6 max-w-sm">
            Bereit für etwas Außergewöhnliches? Schreib uns — wir antworten innerhalb von 24 Stunden.
          </p>
          <div className="mt-10">
            <a
              href="mailto:hallo@voidstudio.de"
              className="font-syne font-semibold text-void-accent text-lg hover:opacity-70 transition-opacity duration-200"
            >
              hallo@voidstudio.de
            </a>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <form
            action="mailto:hallo@voidstudio.de"
            method="get"
            encType="text/plain"
            className="flex flex-col gap-8"
          >
            {fields.map(({ id, label, type, placeholder }) => (
              <div key={id} className="flex flex-col gap-2">
                <label
                  htmlFor={id}
                  className={`font-grotesk font-medium text-xs tracking-widest uppercase transition-colors duration-200 ${
                    focused === id ? 'text-void-accent' : 'text-void-muted'
                  }`}
                >
                  {label}
                </label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  placeholder={placeholder}
                  onFocus={() => setFocused(id)}
                  onBlur={() => setFocused(null)}
                  className="bg-transparent border-b border-void-border focus:border-void-accent outline-none py-3 text-void-text font-grotesk placeholder:text-void-border transition-colors duration-200"
                />
              </div>
            ))}

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className={`font-grotesk font-medium text-xs tracking-widest uppercase transition-colors duration-200 ${
                  focused === 'message' ? 'text-void-accent' : 'text-void-muted'
                }`}
              >
                Nachricht
              </label>
              <textarea
                id="message"
                name="body"
                rows={4}
                placeholder="Erzähl uns von deinem Projekt..."
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                className="bg-transparent border-b border-void-border focus:border-void-accent outline-none py-3 text-void-text font-grotesk placeholder:text-void-border transition-colors duration-200 resize-none"
              />
            </div>

            <button
              type="submit"
              className="self-start font-grotesk font-medium text-sm border border-void-accent text-void-accent px-8 py-4 hover:bg-void-accent hover:text-void-bg transition-all duration-300 mt-2"
            >
              Nachricht senden
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
