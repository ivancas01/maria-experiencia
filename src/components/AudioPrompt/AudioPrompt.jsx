import { motion, AnimatePresence } from 'framer-motion';
import { Music, X } from 'lucide-react';
import './AudioPrompt.css';

export function AudioPrompt({ visible, onAccept, onDecline }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="audio-prompt-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="audio-prompt-card"
            initial={{ scale: 0.88, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28, delay: 0.1 }}
            role="dialog"
            aria-modal="true"
            aria-label="¿Deseas reproducir la música?"
          >
            <div className="audio-prompt-icon" aria-hidden="true">
              <Music size={28} />
            </div>

            <h3 className="audio-prompt-title">¿Escuchamos algo especial?</h3>

            <p className="audio-prompt-body">
              Hay una canción preparada para acompañar esta experiencia.<br />
              <em>Hasta donde te quiero</em> — La Rondalla de Saltillo
            </p>

            <div className="audio-prompt-actions">
              <button
                className="btn btn-primary audio-prompt-yes"
                onClick={onAccept}
                autoFocus
              >
                Sí, reproducir
              </button>
              <button
                className="btn btn-ghost audio-prompt-no"
                onClick={onDecline}
              >
                Ahora no
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
