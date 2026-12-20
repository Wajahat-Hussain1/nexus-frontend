export default function Hero({ cardRef }) {
  return (
    <section className="zcard card-hero" data-card="1" ref={cardRef}>
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="glass-shape glass-a" aria-hidden="true"></div>
      <div className="glass-shape glass-b" aria-hidden="true"></div>
      <div className="glass-shape glass-c" aria-hidden="true"></div>
      <div className="hero-stage">
        <p className="hero-eyebrow">Modular Compute Systems</p>
        <h1 className="hero-title">THE NEXUS</h1>
        <p className="hero-sub">
          Updated automatically by Jenkins CI/CD. One chassis. Infinite configurations. Precision-engineered infrastructure for teams that build at the edge of what hardware allows.
        </p>
      </div>
      <div className="hero-scroll-hint">Scroll to descend</div>
    </section>
  );
}
