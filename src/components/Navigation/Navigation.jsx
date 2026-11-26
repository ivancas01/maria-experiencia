import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters.js';
import './Navigation.css';

export function Navigation({ currentIndex, total, onPrev, onNext, isFirst, isLast }) {
  const chapter = CHAPTERS[currentIndex];

  return (
    <nav className="nav-bar" aria-label="Navegación de capítulos">
      <div className="nav-inner">
        <button
          className="nav-btn nav-prev"
          onClick={onPrev}
          disabled={isFirst}
          aria-label="Capítulo anterior"
        >
          <ChevronLeft size={18} />
          <span className="nav-label">Anterior</span>
        </button>

        <div className="nav-center">
          <div className="nav-progress">
            {CHAPTERS.map((_, i) => (
              <div
                key={i}
                className={`nav-dot ${i === currentIndex ? 'active' : ''} ${i < currentIndex ? 'done' : ''}`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="nav-chapter-label">
            {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {chapter.title}
          </span>
        </div>

        <button
          className="nav-btn nav-next"
          onClick={onNext}
          disabled={isLast}
          aria-label="Siguiente capítulo"
        >
          <span className="nav-label">Siguiente</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </nav>
  );
}
