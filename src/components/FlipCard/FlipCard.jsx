import { useState } from 'react';
import { motion } from 'framer-motion';
import './FlipCard.css';

export function FlipCard({ front, back, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      className={`flip-card ${flipped ? 'flipped' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <div
        className="flip-card-inner"
        onClick={() => setFlipped(f => !f)}
        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setFlipped(f => !f)}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? `Razón: ${back}` : 'Descubrir razón'}
      >
        <div className="flip-face flip-front" aria-hidden={flipped}>
          <span className="flip-sparkle">✦</span>
          <p className="flip-hint">{flipped ? '' : 'Toca para descubrir'}</p>
        </div>
        <div className="flip-face flip-back" aria-hidden={!flipped}>
          <p className="flip-text">{back}</p>
        </div>
      </div>
    </motion.div>
  );
}
