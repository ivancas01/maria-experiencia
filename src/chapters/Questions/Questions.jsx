import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { colorOptions, colorReactions } from '../../data/questions.js';
import './Questions.css';

export function Questions({ onNext, state, setState }) {
  const [selectedColor, setSelectedColor] = useState(state?.color || null);
  const [reaction, setReaction] = useState(state?.reaction || null);
  const [showReaction, setShowReaction] = useState(!!state?.reaction);

  function pickColor(color) {
    setSelectedColor(color.id);
    setReaction(colorReactions[color.id]);
    setShowReaction(true);
    setState({ color: color.id, reaction: colorReactions[color.id] });
  }

  return (
    <div className="chapter-wrapper bg-gradient-rose">
      <div className="chapter-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="questions-header">
            <span className="chapter-number">02</span>
            <h2 className="questions-title">Antes de continuar...</h2>
            <p className="questions-subtitle">
              Hay algo que todavía no sé de ti...
            </p>
          </div>

          <div className="card questions-card">
            <p className="questions-main">¿Cuál es tu color favorito?</p>

            <div className="color-grid" role="group" aria-label="Elige tu color favorito">
              {colorOptions.map(color => (
                <button
                  key={color.id}
                  className={`color-btn ${selectedColor === color.id ? 'selected' : ''}`}
                  onClick={() => pickColor(color)}
                  aria-pressed={selectedColor === color.id}
                  aria-label={`${color.label} ${color.emoji}`}
                  style={{ '--color-swatch': color.hex }}
                >
                  <span className="color-swatch" aria-hidden="true" />
                  <span className="color-label">{color.label}</span>
                </button>
              ))}
            </div>

            <AnimatePresence>
              {showReaction && reaction && (
                <motion.div
                  className="color-reaction"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  aria-live="polite"
                >
                  <span className="reaction-sparkle" aria-hidden="true">✦</span>
                  <p>{reaction}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="questions-actions">
            <button
              className="btn btn-primary"
              onClick={onNext}
            >
              {selectedColor ? 'Continuar' : 'Saltar por ahora'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
