import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code2, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'AetherOS — Spatial Web Workspace',
    category: 'Web Apps',
    description:
      'A futuristic browser-based productivity OS featuring glassmorphic windows, keyboard-first navigation, and real-time collaborative notes.',
    tags: ['React', 'Framer Motion', 'Tailwind CSS', 'WebSockets'],
    gradient: 'from-indigo-600/40 via-violet-600/25 to-cyan-500/30',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Lumina Design System',
    category: 'Design Systems',
    description:
      'An accessible, token-driven component library with 40+ dark-first UI primitives, motion presets, and interactive documentation.',
    tags: ['TypeScript', 'React', 'Figma Tokens', 'Storybook'],
    gradient: 'from-cyan-500/35 via-sky-600/25 to-indigo-600/30',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Veloce — Creative Studio Showcase',
    category: 'Creative',
    description:
      'An editorial portfolio and interactive case-study platform for a boutique motion studio with smooth scroll choreography.',
    tags: ['Next.js', 'GSAP', 'Tailwind CSS', 'Vercel'],
    gradient: 'from-fuchsia-600/35 via-indigo-600/25 to-cyan-500/25',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    title: 'Pulse — AI Analytics Dashboard',
    category: 'Web Apps',
    description:
      'Real-time telemetry and conversion intelligence dashboard with custom SVG data visualizations and sub-second filtering.',
    tags: ['React', 'Tailwind CSS', 'Recharts', 'REST API'],
    gradient: 'from-emerald-500/30 via-cyan-600/25 to-indigo-600/30',
    liveUrl: '#',
    repoUrl: '#',
  },
];

const categories = ['All', 'Web Apps', 'Design Systems', 'Creative'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
              03 / Selected Work
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Featured <span className="text-gradient-accent">projects.</span>
            </h2>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-indigo-500 to-cyan-400 text-slate-950 font-semibold shadow-[0_0_20px_rgba(99,102,241,0.35)]'
                    : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="glass-card group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                {/* Visual Preview Header */}
                <div
                  className={`relative h-52 w-full overflow-hidden bg-gradient-to-br ${project.gradient} p-6`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)]" />
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
                        {project.category}
                      </span>
                      <a
                        href={project.liveUrl}
                        aria-label={`Open ${project.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-slate-950"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>

                    {/* Abstract UI Mockup Bar */}
                    <div className="rounded-2xl border border-white/15 bg-black/35 p-3 backdrop-blur-md">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                        <span className="ml-2 h-2 w-24 rounded-full bg-white/15" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-cyan-300">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-4">
                      <a
                        href={project.liveUrl}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                      <a
                        href={project.repoUrl}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition hover:text-white"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Source Code
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
