import { useState } from 'react';
import { SLICES } from '../data.js';
import { media } from '../utils.js';

export default function Accordion({ cardRef }) {
  const [active, setActive] = useState(null);
  const [hoverCapable] = useState(() => media('(hover: hover) and (pointer: fine)'));

  const onClick = (i) => {
    if (active === i && !hoverCapable) setActive(null);
    else setActive(i);
  };

  return (
    <section className="zcard card-fold" data-card="3" ref={cardRef}>
      <div className="fold-head">
        <h2>Four systems. One spine.</h2>
        <span className="mono">03 / Hover or tap a column</span>
      </div>
      <div
        className="accordion"
        id="accordion"
        onMouseLeave={hoverCapable ? () => setActive(null) : undefined}
      >
        {SLICES.map((s, i) => (
          <button
            key={s.num}
            className={'slice' + (active === i ? ' active' : '')}
            type="button"
            aria-expanded={active === i ? 'true' : 'false'}
            onMouseEnter={hoverCapable ? () => setActive(i) : undefined}
            onFocus={hoverCapable ? () => setActive(i) : undefined}
            onClick={() => onClick(i)}
          >
            <img className="slice-img" src={s.img} alt={s.alt} />
            <div className="slice-shade" aria-hidden="true"></div>
            <div className="slice-idle">
              <span className="slice-num">{s.num}</span>
              <span className="slice-idle-title">{s.title}</span>
              <span className="slice-num" aria-hidden="true">+</span>
            </div>
            <div className="slice-reveal">
              <span className="mono">{s.tag}</span>
              <h3>{s.heading}</h3>
              <p>{s.text}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
