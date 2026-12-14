import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()}{' '}
          <span className="font-display font-semibold text-white">Sreejith</span>
          . Crafted with React, Tailwind CSS &amp; Framer Motion.
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}

