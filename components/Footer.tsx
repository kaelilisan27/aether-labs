'use client';

import { ArrowUp, Sparkles } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-surface/30 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        <div className="md:col-span-6 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center text-white font-bold text-sm shadow-lg">
              Α
            </div>
            <span className="font-display font-bold text-lg tracking-wider text-white">
              AETHER <span className="text-muted font-light text-sm font-mono">LABS</span>
            </span>
          </div>
          <p className="text-muted text-sm font-light max-w-sm leading-relaxed">
            Independent creative technology studio building intelligent digital experiences and experimental software for forward-thinking teams.
          </p>
          <div className="text-xs font-mono text-muted flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>All Systems Operational • Global Edge Network</span>
          </div>
        </div>

        <div className="md:col-span-3 space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-white font-semibold">NAVIGATION</div>
          <ul className="space-y-2.5 text-sm text-muted">
            <li><a href="#work" className="hover:text-white transition-colors">Selected Work</a></li>
            <li><a href="#capabilities" className="hover:text-white transition-colors">Capabilities</a></li>
            <li><a href="#story" className="hover:text-white transition-colors">Methodology</a></li>
            <li><a href="#experiments" className="hover:text-white transition-colors">Experiments</a></li>
            <li><a href="#dashboard" className="hover:text-white transition-colors">Aether Control</a></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-white font-semibold">GLOBAL STUDIOS</div>
          <p className="text-sm text-muted">San Francisco • New York • London • Tokyo</p>
          <div className="text-xs font-mono text-muted pt-2">
            contact@aetherlabs.ai
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted">
        <div>
          © 2026 Aether Labs Inc. All rights reserved. Built with Vercel & React 19.
        </div>
        <button
          onClick={scrollToTop}
          className="px-4 py-2 rounded-full bg-surface border border-border hover:border-accent-blue/50 text-white flex items-center gap-2 transition-all"
        >
          <span>Return to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-accent-blue" />
        </button>
      </div>
    </footer>
  );
}
