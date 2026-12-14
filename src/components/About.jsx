import { motion } from 'framer-motion';
import { Compass, Layers, Zap } from 'lucide-react';

const highlights = [
  {
    icon: Compass,
    title: 'Design-First Engineering',
    description:
      'Bridging the gap between visual aesthetics and clean, scalable frontend architecture.',
  },
  {
    icon: Zap,
    title: 'Fluid Micro-Interactions',
    description:
      'Every transition and hover state is tuned to feel natural, responsive, and purposeful.',
  },
  {
    icon: Layers,
    title: 'Systems Thinking',
    description:
      'Building modular design systems and reusable components that scale effortlessly.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400">
            01 / About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Crafting digital experiences with{' '}
            <span className="text-gradient-accent">precision &amp; soul.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-3xl p-8 lg:col-span-7"
          >
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              I&apos;m <strong className="text-white">Sreejith</strong>, a creative
              developer and digital designer passionate about building web
              experiences that feel alive. My journey started with a curiosity
              for how pixels and code can tell stories—and evolved into a craft
              combining modern React engineering with refined visual design.
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-400">
              Whether I&apos;m prototyping an interactive interface, architecting
              a design system, or fine-tuning animations, I focus on clarity,
              speed, and emotional resonance. Outside of code, I explore
              generative art, minimalist typography, and emerging web
              technologies.
            </p>

            {/* Quick Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  3+
                </div>
                <div className="mt-1 text-xs text-slate-400">Years Crafting</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-cyan-300 sm:text-3xl">
                  25+
                </div>
                <div className="mt-1 text-xs text-slate-400">Projects Shipped</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-indigo-300 sm:text-3xl">
                  100%
                </div>
                <div className="mt-1 text-xs text-slate-400">Detail Obsessed</div>
              </div>
            </div>
          </motion.div>

          {/* Pillars */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card group rounded-2xl p-5 transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/[0.05]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-cyan-300 border border-indigo-400/20 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

