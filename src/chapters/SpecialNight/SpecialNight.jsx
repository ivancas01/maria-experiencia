import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './SpecialNight.css';

function Firework({ x, y, delay }) {
  const particles = Array.from({ length: 8 }, (_, i) => i);
  return (
    <motion.div
      className="firework"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{ delay, duration: 1.5, repeat: Infinity, repeatDelay: 4 }}
      aria-hidden="true"
    >
      {particles.map(i => (
        <motion.span
          key={i}
          className="firework-particle"
          style={{ '--angle': `${i * 45}deg` }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: [0, 1, 0], opacity: [1, 0.6, 0] }}
          transition={{ delay, duration: 1.2, repeat: Infinity, repeatDelay: 4 }}
        />
      ))}
    </motion.div>
  );
}

export function SpecialNight() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 600),
      setTimeout(() => setStep(2), 1800),
      setTimeout(() => setStep(3), 3200),
      setTimeout(() => setStep(4), 4800),
      setTimeout(() => setStep(5), 6400),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="night-wrapper">
      <div className="night-sky" aria-hidden="true">
        {[...Array(40)].map((_, i) => (
          <span
            key={i}
            className="night-star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              animationDelay: `${Math.random() * 3}s`,
              fontSize: `${0.2 + Math.random() * 0.3}rem`,
            }}
          >✦</span>
        ))}
        <Firework x={20} y={20} delay={1.5} />
        <Firework x={75} y={15} delay={2.8} />
        <Firework x={50} y={30} delay={4} />
        <Firework x={30} y={10} delay={5.5} />
        <Firework x={80} y={25} delay={7} />
      </div>

      <div className="night-content">
        {step >= 1 && (
          <motion.p
            className="night-date"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            8 de julio de 2026 · 9:53 p. m.
          </motion.p>
        )}

        {step >= 2 && (
          <motion.p
            className="night-context"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Conmemoración de la Virgen de Chiquinquirá
          </motion.p>
        )}

        {step >= 3 && (
          <motion.p
            className="night-text"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Hay fechas que se quedan guardadas en la memoria sin que uno sepa exactamente por qué.
          </motion.p>
        )}

        {step >= 4 && (
          <motion.p
            className="night-text"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Entre las luces del cielo y una celebración que llenaba de vida aquella noche,
            hubo algo que terminó convirtiéndose en uno de mis recuerdos favoritos.
          </motion.p>
        )}

        {step >= 5 && (
          <motion.p
            className="night-highlight"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
          >
            El día en que te vi por primera vez.
          </motion.p>
        )}
      </div>
    </div>
  );
}
