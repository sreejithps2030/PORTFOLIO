import { motion } from 'framer-motion';
import { Code2, Palette, Cpu } from 'lucide-react';

const skillGroups = [
  {
    title: 'Frontend Engineering',
    icon: Code2,
    accent: 'from-indigo-500/20 to-cyan-500/10',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Framer Motion',
      'HTML5 & CSS3',
      'REST & GraphQL',
    ],
  },
  {
    title: 'Design & Creative',
    icon: Palette,
    accent: 'from-cyan-500/20 to-violet-500/10',
    skills: [
      'UI/UX Design',
      'Design Systems',
      'Figma',
      'Prototyping',
      'Micro-Interactions',
      'Typography',
      'Brand Identity',
      'Responsive Layout',
    ],
  },
  {
    title: 'Tools & Architecture',
    icon: Cpu,
    accent: 'from-violet-500/20 to-indigo-500/10',
    skills: [
      'Vite',
      'Git & GitHub',
      'Node.js',
      'Performance Tuning',
      'SEO Optimization',
      'Accessibility (a11y)',
      'CI/CD',
      'Vercel',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            02 / Skills &amp; Craft
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Tools &amp; technologies I{' '}
            <span className="text-gradient-accent">work with.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card group relative overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:border-indigo-400/35"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${group.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative z-10">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-cyan-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {group.title}
                  </h3>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

