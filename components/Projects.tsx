import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Plus, Play } from 'lucide-react';
import { projects, services } from '../constants';
import type { Language, ProjectCategory } from '../types';
import Modal from './Modal';

interface Props {
  language: Language;
  onQuote: (category: ProjectCategory) => void;
}

export default function Projects({ language, onQuote }: Props) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const pt = language === 'pt';
  const current = projects[index];

  return <section className="work section" id="projects">
    <div className="wrap">
      <h2>{pt ? 'Projetos' : 'Selected work'}<sup className="mono">({String(projects.length).padStart(2, '0')})</sup></h2>
      <div className="collection">
        <div className="index">
          {projects.map((item, i) =>
            <button key={item.title} aria-haspopup="dialog" className={i === index ? 'selected' : ''}
              onPointerEnter={e => { if (e.pointerType === 'mouse') setIndex(i); }}
              onFocus={() => setIndex(i)}
              onClick={() => { setIndex(i); setOpen(true); }}>
              <span className="mono">0{i + 1}</span>{item.title}<ArrowUpRight />
            </button>
          )}
        </div>
        <button className="preview" aria-haspopup="dialog" onClick={() => setOpen(true)}
          aria-label={(pt ? 'Explorar ' : 'Explore ') + current.title}>
          {projects.map((item, i) =>
            <span key={item.title} className={'project-art ' + item.category + (i === index ? ' current' : '')}>
              <img src={item.image} width={item.size[0]} height={item.size[1]} alt="" loading="lazy"
                srcSet={item.small + (item.video ? " 292w, " : " 680w, ") + item.image + " " + item.size[0] + "w"}
                sizes={item.video ? "(max-width: 740px) 25vw, 20vw" : "(max-width: 740px) 90vw, 50vw"} />
            </span>
          )}
          <span className="preview-icon">{current.video ? <Play /> : <Plus />}</span>
        </button>
      </div>
    </div>

    {open && <Modal variant="project" label={current.title} language={language} onClose={() => setOpen(false)}>
      <div className="detail-media">
        {current.video
          ? <video controls autoPlay muted playsInline poster={current.image} src={current.video} aria-label={current.title} />
          : <img src={current.image} width={current.size[0]} height={current.size[1]} alt={current.title} />}
      </div>
      <div className="detail-text">
        <p className="mono">{services[current.category].name[language]}</p>
        <h3>{current.title}</h3>
        <p>{current.description[language]}</p>
        <p className="stack">{current.tags.join('  /  ')}</p>
        {current.link && <a href={current.link} target="_blank" rel="noopener noreferrer" className="pill">
          {pt ? 'Visitar site' : 'Visit website'} <ArrowUpRight size={19} />
        </a>}
        <a href="#contact" className="inline-link" onClick={() => { onQuote(current.category); setOpen(false); }}>
          {pt ? 'Pedir orçamento' : 'Request a quote'} <ArrowDownRight size={18} />
        </a>
      </div>
    </Modal>}
  </section>;
}
