import { useCallback, useEffect, useRef, useState } from 'react';
import Hero from './components/Hero.jsx';
import Macro from './components/Macro.jsx';
import Accordion from './components/Accordion.jsx';
import Matrix from './components/Matrix.jsx';
import Hud from './components/Hud.jsx';
import { cardStyle, clamp01, media } from './utils.js';

const CARD_COUNT = 4;

export default function App() {
  const cards = useRef([]);
  const [progress, setProgress] = useState(0);

  const setCard = (i) => (el) => { cards.current[i] = el; };

  useEffect(() => {
    const reduceMotion = media('(prefers-reduced-motion: reduce)');
    let ticking = false;

    const frame = () => {
      const y = window.scrollY || 0;
      const vh = window.innerHeight;
      if (!reduceMotion) {
        cards.current.forEach((el, i) => {
          if (!el) return;
          const s = cardStyle(i, CARD_COUNT, y, vh);
          el.style.transform = s.transform;
          el.style.opacity = s.opacity;
        });
      }
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(clamp01(y / max));
      ticking = false;
    };

    const request = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(frame);
      }
    };

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    request();
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);

  const gotoCard = useCallback((index) => {
    const vh = window.innerHeight;
    const i = Math.max(0, Math.min(CARD_COUNT - 1, index));
    if (media('(prefers-reduced-motion: reduce)')) {
      const top = cards.current[i].getBoundingClientRect().top + (window.scrollY || 0);
      window.scrollTo(0, top);
    } else {
      window.scrollTo({ top: i * vh, behavior: 'smooth' });
    }
  }, []);

  const onUp = () => gotoCard(Math.ceil((window.scrollY || 0) / window.innerHeight - 0.001) - 1);
  const onDown = () => gotoCard(Math.floor((window.scrollY || 0) / window.innerHeight + 0.001) + 1);

  return (
    <>
      <div className="scroll-spacer" aria-hidden="true"></div>
      <Hero cardRef={setCard(0)} />
      <Macro cardRef={setCard(1)} />
      <Accordion cardRef={setCard(2)} />
      <Matrix cardRef={setCard(3)} />
      <Hud progress={progress} onUp={onUp} onDown={onDown} />
    </>
  );
}
