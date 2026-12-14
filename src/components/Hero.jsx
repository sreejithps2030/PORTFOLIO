import { motion } from 'framer-motion';
import { ArrowRight, Mail, Code2, Palette, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full bg-indigo-600/20 blur-[130px]" />
        <div className="absolute top-1/3 -right-24 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-violet-600/15 blur-[120px]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-indigo-200 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            Available for select freelance &amp; creative collaborations
          </motion.div>

          {/* Large Elegant Name */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="block font-display text-5xl font-bold tracking-tight text-gradient sm:text-7xl lg:text-8xl">
              Sreejith
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 font-display text-2xl font-semibold leading-snug text-slate-200 sm:text-3xl lg:text-[2.1rem]"
          >
            Hi, I&apos;m Sreejith —{' '}
            <span className="text-gradient-accent">
              Creative Developer &amp; Digital Designer.
            </span>
          </motion.h1>

          {/* Short Professional Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            I craft immersive digital products where refined visual design meets
            high-performance engineering. Obsessed with fluid motion, crisp
            typography, and memorable user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-500 via-indigo-400 to-cyan-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.08]"
            >
              <Mail className="h-4 w-4 text-cyan-300" />
              <span>Let&apos;s Connect</span>
            </a>
          </motion.div>
        </div>

        {/* Right Creative Avatar / Digital Identity */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-88 sm:w-88">
            {/* Rotating Outer Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-indigo-400/25"
            />
            {/* Counter-Rotating Inner Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-4 rounded-full border border-cyan-400/20"
            />

            {/* Glowing Core Avatar Card */}
            <div className="glass-card relative flex h-56 w-56 flex-col items-center justify-center overflow-hidden rounded-full shadow-[0_0_60px_rgba(99,102,241,0.25)] sm:h-68 sm:w-68">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-transparent to-cyan-500/20" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <span className="font-display text-6xl font-bold tracking-tighter text-gradient sm:text-7xl">
                  S
                </span>
                <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-300/80">
                  Sreejith.dev
                </span>
              </div>
            </div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel absolute -top-2 right-2 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-medium text-slate-200 shadow-xl"
            >
              <Code2 className="h-4 w-4 text-cyan-400" />
              <span>Frontend Arch</span>
            </motion.div>

            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel absolute bottom-4 -left-2 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-medium text-slate-200 shadow-xl"
            >
              <Palette className="h-4 w-4 text-indigo-400" />
              <span>UI/UX Craft</span>
            </motion.div>

            <motion.div
              animate={{ y: [-4, 5, -4] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel absolute right-0 bottom-8 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-cyan-200 shadow-xl"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Motion</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

