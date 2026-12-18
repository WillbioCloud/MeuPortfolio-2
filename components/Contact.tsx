import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, ChevronDown } from 'lucide-react';
import { services, whatsapp } from '../constants';
import type { Language, ProjectCategory } from '../types';

interface Props {
  language: Language;
  category: ProjectCategory | '';
  onChange: (category: ProjectCategory) => void;
}

export default function Contact({ language, category, onChange }: Props) {
  const [name, setName] = useState('');
  const pt = language === 'pt';
  const service = category && services[category];

  function startChat(event: FormEvent) {
    event.preventDefault();
    if (!service || !name.trim()) return;
    const type = service.name[language].toLowerCase();
    const message = pt
      ? 'Olá, sou ' + name.trim() + '. Gostaria de pedir um orçamento (' + type + ').'
      : 'Hi, I’m ' + name.trim() + '. I’d like a quote for a project (' + type + ').';
    window.open(whatsapp + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  }

  return <section className="section contact" id="contact">
    <div className="wrap">
      <h2>{pt ? 'Vamos conversar?' : 'Let’s talk'}</h2>
      <div className="inquiry">
        <div>
          <p>{pt ? 'Que projeto você tem em mente?' : 'What do you have in mind?'}</p>
          <p>{pt ? 'Escolha o tipo de projeto para ver uma estimativa ou fale comigo pelo WhatsApp.' : 'Choose a project type for an estimate or reach me directly on WhatsApp.'}</p>
          <a className="inline-link" href={whatsapp} target="_blank" rel="noopener noreferrer">+55 64 99923-2217 <ArrowUpRight size={18} /></a>
        </div>
        <form onSubmit={startChat}>
          <label>{pt ? 'Seu nome' : 'Name'}
            <input name="name" required pattern=".*\S.*" value={name} maxLength={90} autoComplete="name"
              placeholder={pt ? 'Como posso te chamar?' : 'Your name'} onChange={e => setName(e.target.value)} />
          </label>
          <label>{pt ? 'Tipo de projeto' : 'Project type'}
            <select name="project" value={category} required onChange={e => onChange(e.target.value as ProjectCategory)}>
              <option value="" disabled>{pt ? 'Escolha uma opção' : 'Choose a project'}</option>
              {Object.entries(services).map(([id, item]) => <option key={id} value={id}>{item.name[language]}</option>)}
            </select>
            <ChevronDown size={20} />
          </label>
          <div className="quote" aria-live="polite">{service && <>
            <span>{pt ? 'Estimativa' : 'Estimate'}</span><strong>{service.price[language]}</strong>
          </>}</div>
          <button className="pill">{pt ? 'Conversar pelo WhatsApp' : 'Chat on WhatsApp'} <ArrowUpRight size={19} /></button>
        </form>
      </div>
      <footer>
        <span>© {new Date().getFullYear()} willbiodev</span>
        <a className="inline-link" href="#home">{pt ? 'Voltar ao topo' : 'Back to top'} <ArrowUp size={18} /></a>
      </footer>
    </div>
  </section>;
}
