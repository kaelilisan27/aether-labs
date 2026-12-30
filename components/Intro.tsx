export default function Intro() {
  return (
    <section className="py-28 bg-surface/50 border-y border-border/60 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <span className="text-xs font-mono uppercase tracking-widest text-accent-blue block mb-4">
            // PHILOSOPHY & CRAFT
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
            Technology should be experienced, <span className="text-gradient">not merely operated.</span>
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-6 text-muted text-lg font-light leading-relaxed">
          <p>
            We live in an era where software has become utilitarian and beige. At Aether Labs, we reject the notion that powerful computing must be devoid of character. We build bespoke digital environments that combine cutting-edge intelligence with uncompromising aesthetic rigor.
          </p>
          <p>
            From high-throughput spatial interfaces to generative real-time systems, our work bridges the gap between raw data and human intuition. Every interaction is sculpted; every transition has purpose.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border">
            <div>
              <div className="font-display text-white font-semibold text-xl mb-1">Intelligence First</div>
              <p className="text-sm text-muted">Integrating modern AI systems natively into user workflows without friction.</p>
            </div>
            <div>
              <div className="font-display text-white font-semibold text-xl mb-1">Art Direction</div>
              <p className="text-sm text-muted">Distinctive visual points of view that elevate brands above template norms.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
