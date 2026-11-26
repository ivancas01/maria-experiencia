import { motion } from 'framer-motion';
import './Welcome.css';

const floatVariant = {
  initial: { y: 0 },
  animate: { y: [-8, 8, -8], transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' } },
};

export function Welcome({ onNext }) {
  return (
    <div className="welcome-wrapper chapter-wrapper bg-gradient-warm">
      <div className="welcome-bg-accents" aria-hidden="true">
        {['✦', '✧', '✦', '·', '✧', '✦'].map((s, i) => (
          <motion.span
            key={i}
            className="welcome-star"
            style={{ '--x': `${10 + i * 15}%`, '--y': `${5 + (i % 3) * 25}%`, '--delay': `${i * 0.4}s`, '--size': `${0.8 + (i % 3) * 0.4}rem` }}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.2, 1] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
          >
            {s}
          </motion.span>
        ))}
      </div>

      <div className="chapter-content welcome-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="welcome-card card"
        >
          <motion.p
            className="welcome-greeting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Hola, María...
          </motion.p>

          <motion.h1
            className="welcome-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Preparé algo especial para ti
          </motion.h1>

          <motion.p
            className="welcome-body"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            No sé exactamente cuánto tiempo te tomará recorrerlo,
            pero espero que disfrutes cada pequeño detalle.
          </motion.p>

          <motion.div
            className="welcome-divider"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            aria-hidden="true"
          />

          <motion.p
            className="welcome-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            Hay nueve capítulos. Tómate el tiempo que necesites.
          </motion.p>

          <motion.button
            className="btn btn-primary welcome-btn"
            onClick={onNext}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Comenzar
          </motion.button>
        </motion.div>

        <motion.div
          className="welcome-flowers"
          aria-hidden="true"
          variants={floatVariant}
          initial="initial"
          animate="animate"
        >
          <span>🌸</span>
          <span>✨</span>
          <span>🌸</span>
        </motion.div>
      </div>
    </div>
  );
}
