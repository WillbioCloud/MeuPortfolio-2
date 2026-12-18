import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import type { Language } from '../types';

interface Props {
  language: Language;
  children: ReactNode;
  onClose: () => void;
  label: string;
  variant: 'menu' | 'game' | 'project';
}

export default function Modal({ children, label, onClose, variant, language }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return <dialog className={variant + '-dialog'} ref={ref} aria-label={label}
    onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="dialog-content">
      <button className="close" aria-label={language === 'pt' ? 'Fechar' : 'Close'} onClick={onClose}><X /></button>
      {children}
    </div>
  </dialog>;
}
