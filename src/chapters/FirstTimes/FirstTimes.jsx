import { motion } from 'framer-motion';
import './FirstTimes.css';

const lines = [
  { text: 'Hay momentos que uno no planea.', delay: 0.3 },
  { text: 'Que simplemente ocurren, sin previo aviso,', delay: 0.9 },
  { text: 'y sin embargo se quedan.', delay: 1.5 },
  { text: '', delay: 1.8 },
  { text: 'María, has sido protagonista de muchas', delay: 2.2 },
  { text: 'de mis primeras veces.', delay: 2.8 },
  { text: '', delay: 3 },
];

export function FirstTimes() {
  return (
    <div className="chapter-wrapper bg-gradient-warm">
      <div className="chapter-content">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="first-times-container"
        >
          <div className="questions-header">
            <span className="chapter-number">07</span>
            <h2>De todas las primeras veces...</h2>
          </div>

          <div className="first-times-poem card">
            {lines.map((line, i) => (
              <motion.p
                key={i}
                className={line.text ? 'poem-line' : 'poem-break'}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: line.delay, duration: 0.7 }}
              >
                {line.text}
              </motion.p>
            ))}

            <motion.div
              className="first-times-divider"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 3.3, duration: 0.8 }}
              aria-hidden="true"
            />

            <motion.p
              className="first-times-central"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 3.8, duration: 1 }}
            >
              De todas mis primeras veces,
              <br />
              <em>la mejor fue haberte visto por primera vez.</em>
            </motion.p>
          </div>

          <motion.div
            className="first-times-accent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 5 }}
            aria-hidden="true"
          >
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
