'use client';

import { useState } from 'react';
import { ArrowUpRight, X, Sparkles, Layers, ShieldCheck, Cpu } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  metrics: string;
  tech: string[];
  gradient: string;
  details: string;
}

export default function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'orbit',
      name: 'ORBIT',
      subtitle: 'Intelligent Data Exploration Interface',
      category: 'Spatial UI / AI',
      year: '2026',
      description: 'A node-based spatial interface for exploring multidimensional vectors and semantic clusters in real time.',
      metrics: '10x query speedup',
      tech: ['Next.js 15', 'WebGL', 'AI SDK', 'Tailwind'],
      gradient: 'from-blue-600/30 to-indigo-900/40',
      details: 'ORBIT revolutionizes how machine learning researchers interact with high-dimensional embedding spaces. By replacing traditional tabular logs with an interactive spatial graph, engineers can isolate anomalies, trace agent reasoning chains, and adjust model hyperparameters visually in milliseconds.',
    },
    {
      id: 'nexus',
      name: 'NEXUS',
      subtitle: 'Connected Digital Ecosystem',
      category: 'Enterprise Platform',
      year: '2026',
      description: 'A multi-tenant microfrontend platform orchestrating real-time services with zero-latency edge routing.',
      metrics: '99.999% uptime',
      tech: ['Microfrontends', 'Edge Compute', 'Global Config', 'React'],
      gradient: 'from-violet-600/30 to-purple-900/40',
      details: 'NEXUS unifies legacy enterprise backends with modern composable frontends. Utilizing Vercel Microfrontends and edge routing, NEXUS enables independent product teams to ship updates to isolated zones simultaneously without deployment collisions or bundle bloat.',
    },
    {
      id: 'synth',
      name: 'SYNTH',
      subtitle: 'Generative Creative Environment',
      category: 'Generative Computing',
      year: '2025',
      description: 'An audio-reactive generative design suite built for real-time brand asset creation and motion choreography.',
      metrics: '500k+ assets generated',
      tech: ['Canvas API', 'Web Audio', 'Tailwind', 'WASM'],
      gradient: 'from-cyan-600/30 to-blue-900/40',
      details: 'SYNTH empowers brand design teams to generate infinitely scalable, mathematically pure visual identities linked directly to audio frequencies and environmental metadata. Built entirely in WebAssembly and HTML5 Canvas, it runs seamlessly in the browser at 60 FPS.',
    },
    {
      id: 'prism',
      name: 'PRISM',
      subtitle: 'Experimental Visual Computing Platform',
      category: 'Research / Shader Lab',
      year: '2025',
      description: 'A browser-based GLSL shader laboratory with live collaborative debugging and instant cloud rendering.',
      metrics: '40ms render pipeline',
      tech: ['GLSL', 'Web Workers', 'Vercel Sandbox', 'TypeScript'],
      gradient: 'from-emerald-600/30 to-teal-900/40',
      details: 'PRISM is an experimental sandbox for pushing the boundaries of web-based graphics. By offloading heavy shader compilation to secure isolated containers via Vercel Sandbox, artists can experiment with complex raymarching algorithms safely and share outputs instantly.',
    },
  ];

  return (
    <section id="work" className="py-28 max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-accent-blue block mb-3">
            // SELECTED WORK
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white">
            Engineered for impact. Crafted for memory.
          </h2>
        </div>
        <p className="text-muted max-w-md mt-4 md:mt-0 text-sm font-light">
          Selected case studies from our studio archive. Click any project to inspect technical architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="glass-panel rounded-3xl p-8 cursor-pointer group glass-panel-hover flex flex-col justify-between relative overflow-hidden"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />

            <div>
              <div className="flex items-center justify-between mb-12">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-surface border border-border text-muted">
                  {project.category} — {project.year}
                </span>
                <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-white group-hover:bg-accent-blue group-hover:border-accent-blue transition-all shadow-md">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              <h3 className="font-display font-bold text-3xl text-white mb-2 group-hover:text-accent-blue transition-colors">
                {project.name}
              </h3>
              <p className="text-sm font-mono text-accent-blue/80 mb-4">{project.subtitle}</p>
              <p className="text-muted text-sm font-light mb-8 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between pt-6 border-t border-border mb-6">
                <span className="text-xs font-mono text-muted">Impact Metric:</span>
                <span className="text-sm font-bold text-white font-mono">{project.metrics}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-md bg-surface/80 border border-border/80 text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/85 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="glass-panel w-full max-w-3xl rounded-3xl p-8 md:p-12 relative overflow-hidden border border-border shadow-2xl">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-accent-blue/10 text-accent-blue border border-accent-blue/30">
                {selectedProject.category}
              </span>
              <span className="text-xs font-mono text-muted">{selectedProject.year}</span>
            </div>

            <h3 className="font-display font-bold text-3xl md:text-4xl text-white mb-2">
              {selectedProject.name}
            </h3>
            <p className="text-accent-blue font-mono text-sm mb-6">{selectedProject.subtitle}</p>

            <div className="space-y-4 text-muted font-light leading-relaxed mb-8">
              <p>{selectedProject.details}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 p-6 rounded-2xl bg-surface border border-border mb-8">
              <div>
                <div className="text-xs font-mono text-muted mb-1">RECORDED IMPACT</div>
                <div className="text-xl font-display font-bold text-white">{selectedProject.metrics}</div>
              </div>
              <div>
                <div className="text-xs font-mono text-muted mb-1">SECURITY & OIDC</div>
                <div className="text-xl font-display font-bold text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-5 h-5" /> Verified
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-border">
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="text-xs font-mono px-3 py-1 rounded-md bg-background border border-border text-muted">
                    {t}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-3 rounded-full bg-white text-background font-medium hover:bg-white/90 transition-all text-sm"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
