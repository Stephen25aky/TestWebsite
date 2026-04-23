import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Kova Collective',
    category: 'Brand Identity',
    gradient: 'from-[#0d1117] via-[#161b22] to-[#1a1f2e]',
    accent: '#00FF88',
    large: true,
  },
  {
    id: 2,
    title: 'Meridian',
    category: 'Webdesign',
    gradient: 'from-[#111118] via-[#1a1a28] to-[#0d0d1a]',
    accent: '#6366f1',
    large: false,
  },
  {
    id: 3,
    title: 'Nordstern',
    category: 'Logo Design',
    gradient: 'from-[#0f1a12] via-[#111f14] to-[#0a0f0b]',
    accent: '#22c55e',
    large: false,
  },
  {
    id: 4,
    title: 'Aurum',
    category: 'Branding',
    gradient: 'from-[#1a1508] via-[#1f1a0a] to-[#0f0d05]',
    accent: '#f59e0b',
    large: false,
  },
]

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className={`relative overflow-hidden group cursor-pointer border border-void-border hover:border-void-accent/20 transition-colors duration-300 rounded-2xl ${
        project.large ? 'md:row-span-2' : ''
      }`}
      style={{ minHeight: project.large ? '480px' : '220px' }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
      <div
        className="absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20"
        style={{ background: `radial-gradient(circle at 30% 50%, ${project.accent} 0%, transparent 60%)` }}
      />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(${project.accent}33 1px, transparent 1px), linear-gradient(90deg, ${project.accent}33 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 bg-void-bg/85 flex flex-col justify-end p-6 rounded-2xl"
      >
        <span
          className="font-grotesk font-medium text-xs tracking-widest uppercase mb-2"
          style={{ color: project.accent }}
        >
          {project.category}
        </span>
        <div className="flex items-center justify-between">
          <h3 className="font-syne font-bold text-void-text text-xl">{project.title}</h3>
          <span className="text-void-accent text-xl">→</span>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Portfolio() {
  return (
    <section id="arbeiten" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
      {/* Centered section header — matching badge pattern */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center mb-16"
      >
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-void-accent/10 text-void-accent border border-void-accent/20">
          <Briefcase size={20} strokeWidth={2} />
        </div>
        <p className="font-grotesk font-medium text-xs text-void-accent tracking-widest uppercase mb-3">
          Arbeiten
        </p>
        <h2
          className="font-syne font-bold text-void-text"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
        >
          Ausgewählte Projekte.
        </h2>
        <p className="font-grotesk text-void-muted text-base mt-4 max-w-lg leading-relaxed">
          Ein Auszug aus unseren Projekten — jedes mit dem gleichen Anspruch: exzellentes Design.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:grid-rows-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-10 flex justify-center"
      >
        <a
          href="#kontakt"
          className="font-grotesk font-medium text-sm border border-void-border text-void-muted px-8 py-4 rounded-xl hover:border-void-accent hover:text-void-accent transition-all duration-300"
        >
          Alle Arbeiten ansehen →
        </a>
      </motion.div>
    </section>
  )
}
