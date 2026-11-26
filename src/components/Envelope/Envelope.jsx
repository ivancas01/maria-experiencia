import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Envelope.css';

export function Envelope({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="envelope-container">
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.div
            key="closed"
            className="envelope"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
          >
            <div className="envelope-body">
              <div className="envelope-flap" aria-hidden="true" />
              <div className="envelope-seal">
                <span>✉</span>
              </div>
            </div>
            <button
              className="envelope-open-btn btn btn-primary"
              onClick={() => setOpen(true)}
              aria-label="Abrir carta"
            >
              Abrir carta
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            className="letter-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {children}
            <button
              className="envelope-close-btn btn-ghost"
              onClick={() => setOpen(false)}
            >
              ← Cerrar carta
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
