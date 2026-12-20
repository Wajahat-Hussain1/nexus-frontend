import { pad3 } from '../utils.js';

export default function Hud({ progress, onUp, onDown }) {
  return (
    <footer className="hud">
      <a className="hud-brand" href="https://www.templatemo.com/tm-629-nexus-system" target="_blank" rel="nofollow noopener noreferrer">
        <span className="dot" aria-hidden="true"></span>Nexus System
      </a>
      <span className="hud-credit">
        FREE CSS TEMPLATES / <a href="https://templatemo.com" target="_blank" rel="nofollow noopener noreferrer">TEMPLATEMO</a>
      </span>
      <div className="hud-progress">
        <div className="hud-track">
          <div className="hud-fill" id="hudFill" style={{ width: `${progress * 100}%` }}></div>
        </div>
        <span className="hud-pct" id="hudPct">{pad3(progress * 100)}%</span>
      </div>
      <div className="hud-nav">
        <button className="hud-arrow" id="navUp" type="button" aria-label="Previous section" disabled={progress <= 0.001} onClick={onUp}>
          <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M2 9L7 4L12 9" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
        <button className="hud-arrow" id="navDown" type="button" aria-label="Next section" disabled={progress >= 0.999} onClick={onDown}>
          <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M2 5L7 10L12 5" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
      </div>
    </footer>
  );
}
