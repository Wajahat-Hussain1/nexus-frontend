import { useState } from 'react';
import { TABS } from '../data.js';

export default function Matrix({ cardRef }) {
  const [activeKey, setActiveKey] = useState('core');
  const current = TABS.find((t) => t.key === activeKey);

  return (
    <section className="zcard card-matrix" data-card="4" ref={cardRef}>
      <div className="matrix-left">
        <p className="mono-tag">04 / Inside the platform</p>
        <h2>Built as a matrix, not a stack.</h2>
        <div className="matrix-tabs" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.key}
              className={'matrix-tab' + (activeKey === t.key ? ' active' : '')}
              type="button"
              role="tab"
              aria-selected={activeKey === t.key ? 'true' : 'false'}
              onClick={() => setActiveKey(t.key)}
            >
              <span className="tab-line">
                <span className="tab-num">{t.num}</span>
                <span className="tab-name">{t.name}</span>
              </span>
              <p>{t.text}</p>
            </button>
          ))}
        </div>
      </div>
      <div className="matrix-right">
        {TABS.map((t) => (
          <img
            key={t.key}
            className={'matrix-img' + (activeKey === t.key ? ' active' : '')}
            data-panel={t.key}
            src={t.img}
            alt={t.alt}
          />
        ))}
        <div className="matrix-img-shade" aria-hidden="true"></div>
        <div className="matrix-caption" id="matrixCaption">{current.caption}</div>
      </div>
    </section>
  );
}
