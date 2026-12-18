import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowUpRight, Gamepad2, Menu } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Modal from './components/Modal';
import type { Language, ProjectCategory } from './types';
import '@fontsource/anton/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './style.css';

const Arcade = lazy(() => import('./components/NeonGame'));

export default function App() {
  const [language, setLanguage] = useState<Language>('pt');
  const [panel, setPanel] = useState<'menu' | 'game' | null>(null);
  const [category, setCategory] = useState<ProjectCategory | ''>('');
  const pt = language === 'pt';

  useEffect(() => {
    document.documentElement.lang = pt ? 'pt-BR' : 'en';
    document.title = 'willbiodev | ' + (pt ? 'Desenvolvedor Full Stack' : 'Full Stack Developer');
  }, [pt]);

  useEffect(() => {
    if (location.hash === '#game') setPanel('game');
    else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  const close = () => setPanel(null);
  const links = <>
    <a href="#projects" onClick={close}>{pt ? 'Projetos' : 'Work'}</a>
    <a href="#about" onClick={close}>{pt ? 'Sobre' : 'About'}</a>
    <button onClick={() => setPanel('game')}>Arcade <Gamepad2 size={19} strokeWidth={1.7} /></button>
  </>;
  const contact = <a href="#contact" className="pill" onClick={close}>{pt ? 'Contato' : 'Contact'} <ArrowUpRight size={18} /></a>;

  return <>
    <a className="skip" href="#main">{pt ? 'Ir para o conteúdo' : 'Skip to content'}</a>
    <header className="nav wrap">
      <a className="brand" href="#home" aria-label={pt ? 'Início' : 'Home'}><img src="/mark.svg" alt="willbiodev" width="55" height="38" /></a>
      <nav className="desktop-links">{links}</nav>
      <div className="tools">
        <button className="language" aria-label={pt ? 'Switch to English' : 'Mudar para português'} onClick={() => setLanguage(pt ? 'en' : 'pt')}>
          <span aria-current={pt}>PT</span> / <span aria-current={!pt}>EN</span>
        </button>
        {contact}
        <button className="menu" aria-expanded={panel === 'menu'} onClick={() => setPanel('menu')} aria-label="Menu"><Menu /></button>
      </div>
    </header>
    <main id="main">
      <Hero language={language} />
      <Projects language={language} onQuote={setCategory} />
      <About language={language} />
      <Contact language={language} category={category} onChange={setCategory} />
    </main>
    {panel && <Modal key={panel} language={language} onClose={close} label={panel === 'menu' ? 'Menu' : 'Space Blasters'} variant={panel}>
      {panel === 'menu' ? <nav>{links}{contact}</nav> :
        <Suspense fallback={<p>Space Blasters…</p>}><Arcade language={language} /></Suspense>}
    </Modal>}
  </>;
}
