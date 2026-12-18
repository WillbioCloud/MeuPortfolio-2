import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import type { Language } from '../types';
import Sound from './Sound';

export default function Hero({ language }: { language: Language }) {
  const pt = language === 'pt';
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const surface = root.current!;
      const setDepth = (selector: string) => gsap.quickSetter(surface.querySelector(selector)!, 'y', 'px');
      const valley = setDepth('.valley');
      const title = setDepth('.hero-title');
      const ground = setDepth('.near');
      const hiker = surface.querySelector<HTMLElement>('.hiker')!;
      const ridge = surface.querySelector<HTMLElement>('.ridge')!;
      const portrait = matchMedia('(max-aspect-ratio: 1/1)');
      let frame = 0;

      function renderDepth() {
        frame = 0;
        const { top, height } = surface.getBoundingClientRect();
        const distance = Math.min(height, Math.max(0, -top));
        const progress = distance / height;
        valley(distance * (portrait.matches ? .27 : .45));
        title(distance * .23);
        ground(distance * .055);
        // Both planes pivot at the boots. Different zoom rates keep the footing fixed.
        hiker.style.transform = 'scale(' + (1 + progress * .17) + ')';
        ridge.style.transform = 'scale(' + (1 + progress * .09) + ')';
      }
      function schedule() {
        if (surface.classList.contains('in-view') && !frame) frame = requestAnimationFrame(renderDepth);
      }
      renderDepth();
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      const observer = new IntersectionObserver(([entry]) => {
        surface.classList.toggle('in-view', entry.isIntersecting);
        if (entry.isIntersecting) schedule();
        else { cancelAnimationFrame(frame); renderDepth(); }
      });
      observer.observe(surface);
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.landscape', { scale: 1.075, duration: 1.65 })
        .from('.wordmark text', { yPercent: 110, duration: 1.1 }, 0.08)
        .from('.role, .hero-base', { opacity: 0, y: 14, duration: 0.75, stagger: 0.13 }, 0.38);
      return () => {
        observer.disconnect();
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        cancelAnimationFrame(frame);
        surface.classList.remove('in-view');
        valley(0);
        title(0);
        ground(0);
        hiker.style.transform = ridge.style.transform = '';
      };
    });
    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const surface = root.current!;
      const moveX = gsap.quickTo('.wordmark', 'x', { duration: .8, ease: 'power3.out' });
      const moveY = gsap.quickTo('.wordmark', 'y', { duration: .8, ease: 'power3.out' });
      function follow(event: PointerEvent) {
        const box = surface.getBoundingClientRect();
        moveX((event.clientX / box.width - .5) * 20);
        moveY(((event.clientY - box.top) / box.height - .5) * 12);
      }
      function reset() { moveX(0); moveY(0); }
      surface.addEventListener('pointermove', follow);
      surface.addEventListener('pointerleave', reset);
      return () => {
        surface.removeEventListener('pointermove', follow);
        surface.removeEventListener('pointerleave', reset);
      };
    });
    return () => media.revert();
  }, { scope: root });

  return <section className="hero" id="home" ref={root} data-enter="">
    <div className="landscape" aria-hidden="true">
      <div className="valley">
        <div className="summit">
          <img src="/images/valley.webp" width="1672" height="941" alt="" fetchPriority="high" />
          <div className="mist mist-far" />
          <div className="mist mist-near" />
        </div>
      </div>
    </div>
    <div className="hero-title wrap">
      <h1>
        <span className="role mono">{pt ? 'Desenvolvedor Full Stack' : 'Full Stack Developer'}</span>
        <svg className="wordmark" viewBox="0 0 1000 230" preserveAspectRatio="none" role="img" aria-label="willbiodev">
          <text x="2" y="222" textLength="992" lengthAdjust="spacingAndGlyphs">WILLBIODEV</text>
        </svg>
      </h1>
    </div>
    <div className="landscape foreground" aria-hidden="true">
      <div className="near">
        <div className="summit">
          <img className="ridge" width="1672" height="941" src="/images/summit.webp" alt="" fetchPriority="high" />
          <img className="hiker" width="1672" height="941" src="/images/summit.webp" alt="" fetchPriority="high" />
        </div>
      </div>
    </div>
    <div className="hero-base wrap">
      <p className="status"><i />{pt ? 'Disponível para projetos' : 'Available for work'}</p>
      <a href="#projects" className="explore" aria-label={pt ? 'Ver projetos' : 'View work'}><ArrowDown size={25} strokeWidth={1.6} /></a>
      <Sound language={language} />
    </div>
  </section>;
}
