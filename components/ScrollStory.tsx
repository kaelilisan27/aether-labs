'use client';

import { useState } from 'react';
import { Eye, Brain, Lightbulb, Hammer } from 'lucide-react';

export default function ScrollStory() {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      step: '01',
      title: 'Observe',
      subtitle: 'Gathering signal from noise',
      description: 'We begin by deeply analyzing user workflows, system constraints, and untapped potential. No assumptions are made without empirical data.',
      icon: Eye,
      metric: '100% Context Mapping',
    },
    {
      step: '02',
      title: 'Understand',
      subtitle: 'Distilling core architecture',
      description: 'We map information hierarchies, identify friction points, and establish the technical and aesthetic boundaries of the solution.',
      icon: Brain,
      metric: 'Zero-Redundancy Design',
    },
    {
      step: '03',
      title: 'Imagine',
      subtitle: 'Sculpting the art direction',
      description: 'We explore radical design concepts, motion choreography, and interaction models that give the product its distinctive character.',
      icon: Lightbulb,
      metric: 'Bespoke Visual Systems',
    },
    {
      step: '04',
      title: 'Build',
      subtitle: 'Executing with precision',
      description: 'We write robust, accessible, high-performance code using modern frameworks and rigorous verification standards.',
      icon: Hammer,
      metric: '60 FPS / A+ Accessibility',
    },
  ];

  const currentStage = stages[activeStage];
  const ActiveIcon = currentStage.icon;

  return (
    <section id="story" className="py-28 bg-surface/30 border-y border-border/60 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-accent-blue block mb-3">
              // METHODOLOGY
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white">
              The Aether workflow in four stages.
            </h2>
          </div>
          <p className="text-muted max-w-md mt-4 md:mt-0 text-sm font-light">
            Click through our stages to inspect how we transform ambiguous briefs into polished digital reality.
          </p>
        </div>

        {/* Stage selection tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = activeStage === idx;
            return (
              <button
                key={stage.step}
                onClick={() => setActiveStage(idx)}
                className={`p-6 rounded-2xl text-left transition-all border flex flex-col justify-between ${
                  isActive
                    ? 'bg-elevated border-accent-blue/50 shadow-lg shadow-accent-blue/10'
                    : 'glass-panel border-border/60 hover:border-border'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-xs font-mono ${isActive ? 'text-accent-blue font-bold' : 'text-muted'}`}>
                    STAGE {stage.step}
                  </span>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-accent-blue' : 'text-muted'}`} />
                </div>
                <div>
                  <div className={`font-display font-bold text-xl mb-1 ${isActive ? 'text-white' : 'text-muted'}`}>
                    {stage.title}
                  </div>
                  <div className="text-xs text-muted truncate">{stage.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active stage showcase card */}
        <div className="glass-panel p-8 md:p-12 rounded-3xl border border-border/80 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-mono text-accent-blue">
                <span>STAGE {currentStage.step} — ACTIVE PROCESS</span>
              </div>
              <h3 className="font-display font-bold text-3xl md:text-4xl text-white">
                {currentStage.subtitle}
              </h3>
              <p className="text-muted text-lg font-light leading-relaxed max-w-2xl">
                {currentStage.description}
              </p>
              <div className="pt-4 flex items-center gap-4 text-xs font-mono text-muted">
                <span>Benchmark Metric:</span>
                <span className="text-white font-bold bg-surface px-3 py-1 rounded-md border border-border">
                  {currentStage.metric}
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center items-center p-8 rounded-2xl bg-surface/80 border border-border text-center">
              <div className="w-16 h-16 rounded-2xl bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center text-accent-blue mb-4 shadow-xl">
                <ActiveIcon className="w-8 h-8" />
              </div>
              <div className="font-display font-bold text-xl text-white mb-1">
                {currentStage.title} Phase
              </div>
              <p className="text-xs text-muted font-mono">Aether Labs Quality Standard</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
