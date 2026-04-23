export default function Footer() {
  const links = [
    { label: 'Leistungen', href: '#leistungen' },
    { label: 'Arbeiten', href: '#arbeiten' },
    { label: 'Kontakt', href: '#kontakt' },
  ]

  return (
    <footer className="border-t border-void-border px-6 md:px-12 lg:px-24 py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-grotesk text-sm text-void-muted">
          © 2026 Void Studio. Alle Rechte vorbehalten.
        </p>
        <nav>
          <ul className="flex items-center gap-6">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="font-grotesk text-sm text-void-muted hover:text-void-text transition-colors duration-200"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
