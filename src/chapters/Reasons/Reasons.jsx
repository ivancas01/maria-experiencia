import { motion } from 'framer-motion';
import { reasons } from '../../data/reasons.js';
import { FlipCard } from '../../components/FlipCard/FlipCard.jsx';
import './Reasons.css';

export function Reasons() {
  return (
    <div className="chapter-wrapper bg-gradient-warm">
      <div className="chapter-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="questions-header">
            <span className="chapter-number">05</span>
            <h2>Algunas cosas que me gustan de ti</h2>
            <p className="questions-subtitle">Toca cada tarjeta para descubrirlas</p>
          </div>

          <div className="reasons-grid">
            {reasons.map((r, i) => (
              <FlipCard key={r.id} front={r.front} back={r.back} index={i} />
            ))}
          </div>

          <motion.p
            className="reasons-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Y probablemente hay más que todavía no sé cómo nombrar.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
