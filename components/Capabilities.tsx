'use client';

import { Cpu, Layout, Terminal, Box } from 'lucide-react';

export default function Capabilities() {
  const capabilities = [
    {
      id: '01',
      title: 'Intelligent Systems',
      description: 'Custom AI agent pipelines, multi-model routing, and durable workflow architectures built for production scale.',
      icon: Cpu,
      tag: 'AI & AGENTS',
      gradient: 'from-blue-500/20 to-transparent',
    },
    {
      id: '02',
      title: 'Digital Experiences',
      description: 'Immersive web applications, high-performance SPAs, and responsive interfaces with buttery-smooth motion design.',
      icon: Layout,
      tag: 'FRONTEND CRAFT',
      gradient: 'from-violet-500/20 to-transparent',
    },
    {
      id: '03',
      title: 'Creative Computing',
      description: 'Generative art systems, WebGL shaders, interactive particle engines, and real-time canvas visualisations.',
      icon: Terminal,
      tag: 'GENERATIVE',
      gradient: 'from-cyan-500/20 to-transparent',
    },
    {
      id: '04',
      title: 'Experimental Interfaces',
      description: 'Spatial UI frameworks, custom cursor ecosystems, and keyboard-first navigation systems for power users.',
      icon: Box,
      tag: 'INTERACTION',
      gradient: 'from-emerald-500/20 to-transparent',
    },
  ];

  return (
    <section id="capabilities" className="py-28 max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-accent-blue block mb-3">
            // CORE CAPABILITIES
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white">
            Disciplined execution across the digital stack.
          </h2>
        </div>
        <p className="text-muted max-w-md mt-4 md:mt-0 text-sm font-light">
          We operate at the intersection of deep engineering and refined design direction.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {capabilities.map((cap) => {
          const Icon = cap.icon;
          return (
            <div
              key={cap.id}
              className="glass-panel p-8 rounded-3xl relative overflow-hidden group glass-panel-hover flex flex-col justify-between"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cap.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-accent-blue group-hover:scale-110 transition-transform shadow-lg">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-surface border border-border text-muted">
                    {cap.tag}
                  </span>
                </div>

                <div className="font-mono text-xs text-muted mb-2">{cap.id} //</div>
                <h3 className="font-display font-bold text-2xl text-white mb-3 group-hover:text-accent-blue transition-colors">
                  {cap.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed font-light mb-8">
                  {cap.description}
                </p>
              </div>

              <div className="pt-6 border-t border-border flex items-center justify-between text-xs text-muted group-hover:text-white transition-colors">
                <span>Explore Technical Spec</span>
                <span className="font-mono text-accent-blue group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
