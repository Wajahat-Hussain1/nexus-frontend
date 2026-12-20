import { NODE_STATS } from '../data.js';

export default function Macro({ cardRef }) {
  return (
    <section className="zcard card-macro" data-card="2" ref={cardRef}>
      <img className="macro-img" src="/images/nexus-macro.jpg" alt="Macro view of the Nexus core module" />
      <div className="macro-shade" aria-hidden="true"></div>
      <div className="crosshair-v" aria-hidden="true"></div>
      <div className="crosshair-h" aria-hidden="true"></div>
      <div className="node-dot" aria-hidden="true"></div>
      <div className="node-box">
        <p className="node-box-tag">NODE / NX-07 TELEMETRY</p>
        {NODE_STATS.map((s) => (
          <div className="node-stat" key={s.label}>
            <span>{s.label}</span>
            <span>{s.value}</span>
          </div>
        ))}
      </div>
      <div className="macro-caption">
        <span className="mono">02 / Engineered in the open</span>
        <h2>Every micron is accounted for.</h2>
      </div>
    </section>
  );
}
