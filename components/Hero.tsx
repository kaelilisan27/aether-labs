'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, Terminal, Sparkles, Cpu } from 'lucide-react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle constellation
    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number }> = [];
    const count = 35;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1,
      });
    }

    let mouse = { x: width / 2, y: height / 2 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      particles.forEach((particle) => {
        particle.vx = 0;
        particle.vy = 0;
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connecting lines and particles
      ctx.fillStyle = 'rgba(59, 130, 246, 0.5)';
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.12)';
      ctx.lineWidth = 1;

      particles.forEach((p, i) => {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect particles near mouse or each other
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect to mouse
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 150) {
          ctx.strokeStyle = `rgba(139, 92, 246, ${1 - mdist / 150})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      });

      // Draw central geometric halo
      const centerX = width / 2;
      const centerY = height / 2;
      const gradient = ctx.createRadialGradient(centerX, centerY, 20, centerX, centerY, 250);
      gradient.addColorStop(0, 'rgba(59, 130, 246, 0.1)');
      gradient.addColorStop(0.5, 'rgba(139, 92, 246, 0.05)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 250, 0, Math.PI * 2);
      ctx.fill();

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Ambient glow background */}
      <div className="absolute inset-0 glow-gradient pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Interactive canvas centerpiece background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-auto opacity-70" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left text column */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          <div className="hero-rise inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-xs font-mono text-muted" style={{ animationDelay: '80ms' }}>
            <span className="w-2 h-2 rounded-full bg-accent-blue animate-ping" />
            <span>EST. 2026 — INDEPENDENT STUDIO</span>
          </div>

          <h1 className="hero-rise font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.08]" style={{ animationDelay: '180ms' }}>
            WE BUILD <br />
            <span className="text-gradient-accent">WHAT COMES NEXT.</span>
          </h1>

          <p className="hero-rise text-muted text-lg sm:text-xl font-light max-w-xl leading-relaxed" style={{ animationDelay: '300ms' }}>
            An independent creative technology studio exploring the intersection of intelligence, design, and digital experience.
          </p>

          <div className="hero-rise flex flex-wrap items-center gap-4 pt-2" style={{ animationDelay: '420ms' }}>
            <a
              href="#work"
              className="px-8 py-4 rounded-full bg-white text-background font-medium hover:bg-white/90 transition-all flex items-center gap-3 shadow-xl shadow-white/5"
            >
              <span>Explore Selected Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#experiments"
              className="px-8 py-4 rounded-full bg-surface border border-border hover:border-accent-blue/50 text-white font-medium transition-all flex items-center gap-2"
            >
              <Terminal className="w-4 h-4 text-accent-blue" />
              <span>View Experiments</span>
            </a>
          </div>

          <div className="hero-rise grid grid-cols-3 gap-8 pt-8 border-t border-border/60 w-full max-w-lg mt-4" style={{ animationDelay: '540ms' }}>
            <div>
              <div className="font-display font-bold text-2xl text-white">100%</div>
              <div className="text-xs text-muted font-mono mt-1">Independent</div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl text-white">4.8B</div>
              <div className="text-xs text-muted font-mono mt-1">Tokens Processed</div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl text-white">12+</div>
              <div className="text-xs text-muted font-mono mt-1">Global Awards</div>
            </div>
          </div>
        </div>

        {/* Right visual architectural card */}
        <div className="lg:col-span-5 hidden lg:block">
          <div className="hero-rise glass-panel p-8 rounded-3xl relative overflow-hidden group" style={{ animationDelay: '360ms' }}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/10 rounded-full blur-2xl group-hover:bg-accent-violet/20 transition-all" />
            
            <div className="flex items-center justify-between pb-6 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="text-xs font-mono text-muted flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-accent-blue" />
                <span>aether-core v4.2</span>
              </div>
            </div>

            <div className="py-8 space-y-4 font-mono text-xs text-muted">
              <div className="flex items-center justify-between text-white">
                <span>[SYSTEM_STATUS]</span>
                <span className="text-emerald-400 font-bold">OPERATIONAL</span>
              </div>
              <div className="p-4 rounded-xl bg-background/60 border border-border space-y-2 text-muted">
                <div className="text-accent-blue">// Active Neural Pipeline</div>
                <div>&gt; initializing spatial computation...</div>
                <div>&gt; loading quantum interface tokens...</div>
                <div className="text-white">&gt; ready for human interaction.</div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span>LATENCY: 14ms</span>
                <span className="text-accent-violet">REGION: GLOBAL-EDGE</span>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted">
              <span>Secure Connection</span>
              <span className="text-white font-mono flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-accent-cyan" /> OIDC Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
