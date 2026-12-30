'use client';

import { useEffect, useRef, useState } from 'react';
import { Eye, Brain, Lightbulb, Hammer, ArrowDown } from 'lucide-react';

const stages = [
  {
    step: '01',
    title: 'Observe',
    subtitle: 'Gathering signal from noise',
    description:
      'We begin by deeply analyzing user workflows, system constraints, and untapped potential. No assumptions are made without empirical data.',
    icon: Eye,
    metric: '100% Context Mapping',
  },
  {
    step: '02',
    title: 'Understand',
    subtitle: 'Distilling core architecture',
    description:
      'We map information hierarchies, identify friction points, and establish the technical and aesthetic boundaries of the solution.',
    icon: Brain,
    metric: 'Zero-Redundancy Design',
  },
  {
    step: '03',
    title: 'Imagine',
    subtitle: 'Sculpting the art direction',
    description:
      'We explore radical design concepts, motion choreography, and interaction models that give the product its distinctive character.',
    icon: Lightbulb,
    metric: 'Bespoke Visual Systems',
  },
  {
    step: '04',
    title: 'Build',
    subtitle: 'Executing with precision',
    description:
      'We write robust, accessible, high-performance code using modern frameworks and rigorous verification standards.',
    icon: Hammer,
    metric: '60 FPS / A+ Accessibility',
  },
];

export default function ScrollStory() {
  const [activeStage, setActiveStage] = useState(0);
  const stageRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const nodes = stageRefs.current.filter((node): node is HTMLElement => node !== null);
    if (nodes.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveStage(0);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const index = Number((visible.target as HTMLElement).dataset.stageIndex);
          if (!Number.isNaN(index)) setActiveStage(index);
        }
      },
      {
        threshold: [0.25, 0.55, 0.8],
        rootMargin: '-18% 0px -42% 0px',
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const scrollToStage = (index: number) => {
    stageRefs.current[index]?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  const ActiveIcon = stages[activeStage].icon;

  return (
    <section id="story" className="py-28 bg-surface/30 border-y border-border/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-accent-blue block mb-3">
              // SCROLL-DRIVEN METHODOLOGY
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white max-w-3xl">
              The Aether workflow unfolds in four stages.
            </h2>
          </div>
          <p className="text-muted max-w-md text-sm font-light">
            Scroll through the narrative, or select a stage to move directly to it. The visual system tracks your position without hijacking scroll.
          </p>
        </div>

        {/* Stage navigation and progress */}
        <div className="mb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const active = activeStage === index;
              return (
                <button
                  key={stage.step}
                  onClick={() => scrollToStage(index)}
                  aria-current={active ? 'step' : undefined}
                  className={`p-4 rounded-2xl text-left transition-all border flex items-center gap-3 ${
                    active
                      ? 'bg-elevated border-accent-blue/50 shadow-lg shadow-accent-blue/10'
                      : 'glass-panel border-border/60 hover:border-border'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-accent-blue' : 'text-muted'}`} />
                  <span>
                    <span className={`block text-[10px] font-mono ${active ? 'text-accent-blue' : 'text-muted'}`}>
                      {stage.step}
                    </span>
                    <span className={`block font-display font-semibold text-sm ${active ? 'text-white' : 'text-muted'}`}>
                      {stage.title}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="h-px bg-border overflow-hidden rounded-full" role="progressbar" aria-label="Methodology reading progress" aria-valuemin={0} aria-valuemax={4} aria-valuenow={activeStage + 1}>
            <div
              className="h-full bg-gradient-to-r from-accent-blue via-accent-violet to-accent-cyan transition-[width] duration-500 ease-out"
              style={{ width: `${((activeStage + 1) / stages.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Sticky visual narrator */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-28">
              <div className="glass-panel rounded-[2rem] border border-border/80 p-10 min-h-[440px] flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-accent-blue/15 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-accent-violet/15 rounded-full blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <span className="text-xs font-mono text-accent-blue">STAGE {stages[activeStage].step} / 04</span>
                  <ArrowDown className="w-4 h-4 text-muted animate-bounce" />
                </div>

                <div className="relative py-10">
                  <div className="w-20 h-20 rounded-3xl bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center text-accent-blue mb-8 shadow-2xl shadow-accent-blue/10">
                    <ActiveIcon className="w-10 h-10" />
                  </div>
                  <div className="font-mono text-xs text-accent-violet mb-3">{stages[activeStage].subtitle}</div>
                  <h3 className="font-display font-bold text-5xl text-white mb-5">{stages[activeStage].title}</h3>
                  <p className="text-muted text-base font-light leading-relaxed">{stages[activeStage].description}</p>
                </div>

                <div className="relative pt-6 border-t border-border flex items-center justify-between gap-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted">Benchmark</span>
                  <span className="text-xs font-mono text-white bg-surface px-3 py-1.5 rounded-lg border border-border">
                    {stages[activeStage].metric}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling narrative stages */}
          <div className="lg:col-span-7">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const active = activeStage === index;
              return (
                <article
                  key={stage.step}
                  data-stage-index={index}
                  ref={(node) => {
                    stageRefs.current[index] = node;
                  }}
                  className="min-h-[72vh] lg:min-h-[82vh] flex items-center py-10 lg:py-16 border-t border-border/60 first:border-t-0"
                >
                  <div className="w-full">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-colors ${active ? 'bg-accent-blue/15 border-accent-blue/40 text-accent-blue' : 'bg-surface border-border text-muted'}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-sm text-muted">{stage.step} — {stage.title.toUpperCase()}</span>
                    </div>
                    <h3 className="font-display font-bold text-4xl sm:text-6xl text-white leading-[1.02] mb-6">
                      {stage.subtitle}
                    </h3>
                    <p className="text-muted text-lg font-light leading-relaxed max-w-2xl mb-8">
                      {stage.description}
                    </p>
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-surface border border-border text-xs font-mono text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                      {stage.metric}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
