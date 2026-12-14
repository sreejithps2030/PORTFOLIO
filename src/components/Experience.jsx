import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const timeline = [
  {
    type: 'Experience',
    icon: Briefcase,
    period: '2024 — Present',
    title: 'Creative Frontend Developer',
    organization: 'Freelance & Studio Collaborations',
    description:
      'Designing and engineering bespoke web applications, interactive brand experiences, and high-converting product interfaces for startups and creators.',
  },
  {
    type: 'Achievement',
    icon: Award,
    period: '2023',
    title: 'UI/UX & Frontend Excellence',
    organization: 'Design & Hackathon Recognitions',
    description:
      'Recognized for crafting accessible, motion-rich web prototypes and leading frontend architecture in rapid product sprints.',
  },
  {
    type: 'Education',
    icon: GraduationCap,
    period: '2020 — 2024',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'University / Institute of Technology',
    description:
      'Focused on software engineering, human-computer interaction, and modern web technologies while building numerous open-source projects.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            04 / Journey
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Experience, education &amp;{' '}
            <span className="text-gradient-accent">milestones.</span>
          </h2>
        </motion.div>

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-6 before:w-px before:bg-gradient-to-b before:from-indigo-500/50 before:via-cyan-400/40 before:to-transparent md:before:left-8">
          {timeline.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Timeline Node */}
                <div className="absolute top-6 left-1.5 flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-[#0b0d14] text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.2)] md:left-3.5">
                  <Icon className="h-4 w-4" />
                </div>

                <div className="glass-card rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:border-indigo-400/30">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] text-indigo-200">
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-300/90">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

