'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, RefreshCw, Sliders, Type, Compass } from 'lucide-react';

export default function Experiments() {
  const [activeTab, setActiveTab] = useState<'particles' | 'typography' | 'geometry'>('particles');

  // Interactive Geometry state
  const [rotation, setRotation] = useState({ x: 15, y: 30 });
  const [scale, setScale] = useState(1);

  // Generative Particle simulation state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [particleCount, setParticleCount] = useState(60);

  useEffect(() => {
    if (activeTab !== 'particles') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const pts: Array<{ x: number; y: number; vx: number; vy: number; color: string }> = [];
    const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#ffffff'];

    for (let i = 0; i < particleCount; i++) {
      pts.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      pts.forEach((point) => {
        point.vx = 0;
        point.vy = 0;
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      pts.forEach((p, idx) => {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        for (let j = idx + 1; j < pts.length; j++) {
          const p2 = pts[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 90) {
            ctx.strokeStyle = `rgba(59, 130, 246, ${1 - dist / 90})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });
      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, [activeTab, particleCount]);

  return (
    <section id="experiments" className="py-28 max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-accent-blue block mb-3">
            // EXPERIMENTAL LABS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white">
            Interactive prototypes & generative systems.
          </h2>
        </div>
        <div className="flex gap-2 mt-6 md:mt-0 bg-surface p-1.5 rounded-2xl border border-border">
          <button
            onClick={() => setActiveTab('particles')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-2 ${
              activeTab === 'particles' ? 'bg-accent-blue text-white shadow-md' : 'text-muted hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Particles
          </button>
          <button
            onClick={() => setActiveTab('typography')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-2 ${
              activeTab === 'typography' ? 'bg-accent-blue text-white shadow-md' : 'text-muted hover:text-white'
            }`}
          >
            <Type className="w-3.5 h-3.5" /> Typography
          </button>
          <button
            onClick={() => setActiveTab('geometry')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-2 ${
              activeTab === 'geometry' ? 'bg-accent-blue text-white shadow-md' : 'text-muted hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" /> Geometry
          </button>
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-8 border border-border min-h-[500px] flex flex-col justify-between relative overflow-hidden">
        {/* Lab 1: Particle System */}
        {activeTab === 'particles' && (
          <div className="absolute inset-0 flex flex-col">
            <canvas ref={canvasRef} className="w-full h-full" />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-surface/90 backdrop-blur-md border border-border flex items-center justify-between z-10">
              <div className="text-xs font-mono text-muted">
                DEMO 01: Generative Constellation Engine
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-muted">Density: {particleCount}</span>
                <button
                  onClick={() => setParticleCount(particleCount === 60 ? 100 : 60)}
                  className="px-4 py-1.5 rounded-xl bg-accent-blue text-white text-xs font-mono flex items-center gap-1.5 shadow-md"
                >
                  <RefreshCw className="w-3 h-3" /> Re-seed
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Lab 2: Typographic Composition */}
        {activeTab === 'typography' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            <div className="space-y-4 max-w-3xl">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-surface border border-border text-accent-violet">
                DEMO 02: Dynamic Typographic Scale
              </span>
              <h3 className="font-display font-bold text-4xl sm:text-6xl text-gradient-accent tracking-tighter">
                REDEFINING WEB FLUIDITY
              </h3>
              <p className="text-muted text-base font-light">
                Hover or interact to witness variable weights and tracking adjustments designed for high-end editorial experiences.
              </p>
              <div className="pt-6 flex justify-center gap-4 font-mono text-xs text-muted">
                <span className="px-3 py-1 rounded bg-surface border border-border">WEIGHT: 700</span>
                <span className="px-3 py-1 rounded bg-surface border border-border">KERNING: -0.04em</span>
                <span className="px-3 py-1 rounded bg-surface border border-border">LEADING: 1.08</span>
              </div>
            </div>
          </div>
        )}

        {/* Lab 3: Interactive Geometry */}
        {activeTab === 'geometry' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <div className="w-64 h-64 border border-accent-blue/40 rounded-3xl flex items-center justify-center relative shadow-2xl transition-transform duration-150"
              style={{
                transform: `perspective(800px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})`,
              }}
            >
              <div className="absolute inset-4 border border-accent-violet/40 rounded-2xl rotate-45" />
              <div className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-accent-blue to-accent-violet opacity-80 blur-md" />
              <div className="font-mono text-xs text-white z-10">AETHER_GRID</div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-surface/90 backdrop-blur-md border border-border flex items-center justify-between z-10 max-w-lg mx-auto">
              <div className="text-xs font-mono text-muted">Rotate & Scale Matrix</div>
              <div className="flex gap-2">
                <button
                  onClick={() => setRotation({ x: rotation.x + 15, y: rotation.y + 15 })}
                  className="px-3 py-1 rounded-xl bg-surface border border-border text-xs font-mono text-white"
                >
                  Rotate
                </button>
                <button
                  onClick={() => setScale(scale === 1 ? 1.25 : 1)}
                  className="px-3 py-1 rounded-xl bg-accent-blue text-xs font-mono text-white"
                >
                  Scale
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
