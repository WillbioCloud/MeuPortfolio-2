import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import type { Language } from '../types';
import roll from './counter-rolls.js';
import ripple from './liquid-hover.js';
import './counter-rolls.css';
import './liquid-hover.css';

const motion = {
  reduced: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  coarse: () => matchMedia('(pointer: coarse)').matches,
  clamp: (n: number, min: number, max: number) => Math.min(max, Math.max(min, n)),
  once(element: Element, run: () => void, options: IntersectionObserverInit) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        run();
      }
    }, options);
    observer.observe(element);
    return { destroy: () => observer.disconnect() };
  },
};

export default function About({ language }: { language: Language }) {
  const pt = language === 'pt';
  const portrait = useRef<HTMLElement>(null);
  const stats = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = stats.current!.querySelectorAll('[data-count]');
    const values = Array.from(elements, el => el.textContent);
    const counters = roll(stats.current, {}, motion);
    const photo = ripple(portrait.current, { strength: 0.25 }, motion);
    return () => {
      counters.destroy?.();
      photo.destroy?.();
      elements.forEach((el, i) => { el.textContent = values[i]; });
    };
  }, []);

  return <section id="about" className="section about">
    <div className="wrap bio">
      <h2>{pt ? 'Sobre mim' : 'About me'}</h2>
      <figure ref={portrait} data-moment="liquid-hover">
        <img src="/images/portrait.webp" width="2100" height="1172" srcSet="/images/portrait-small.webp 900w, /images/portrait.webp 2100w" sizes="(max-width: 740px) 169vw, 136vh" loading="lazy" alt={pt ? 'Retrato de willbiodev' : 'Portrait of willbiodev'} />
      </figure>
      <div className="bio-text">
        <p>{pt ? 'Sou desenvolvedor full stack no Brasil. Crio sites, aplicativos e sistemas web, da primeira tela até a API.' :
          'I’m a full stack developer based in Brazil. I build websites, mobile apps and web applications, from the first screen to the API.'}</p>
        <p>{pt ? 'Trabalho com React, Next.js, TypeScript, Node.js e PostgreSQL. Para as interações em 3D, uso Three.js e WebGL.' :
          'I work with React, Next.js, TypeScript, Node.js and PostgreSQL. For 3D interactions, I use Three.js and WebGL.'}</p>
        <div className="stats" ref={stats} data-moment="counter-rolls">
          <div><strong data-count="">5+</strong>{pt ? 'anos de experiência' : 'years of experience'}</div>
          <div><strong data-count="">10+</strong>{pt ? 'projetos entregues' : 'projects shipped'}</div>
        </div>
        <a href="#contact" className="inline-link">{pt ? 'Vamos conversar' : 'Let’s talk'} <ArrowDownRight /></a>
      </div>
    </div>
  </section>;
}
