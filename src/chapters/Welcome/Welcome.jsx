import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../../utils/assetUrl';
import './Welcome.css';

const LETTER_LINES = [
  { delay: 0.6,  text: 'Hola, María,' },
  { delay: 1.1,  text: 'No sé bien cómo empezar esto. Supongo que no hay una forma bonita de decirle a alguien que lo extrañas, así que voy a ser honesto: te extraño.' },
  { delay: 2.0,  text: 'Han sido unas semanas difíciles. Me acostumbré tanto a ti, a tu presencia, a saber que estabas ahí, que ahora hay un silencio que no termina de sentirse normal.' },
  { delay: 3.0,  text: 'No pretendo que vuelvas. Sé que quizás eso sea egoísta de mi parte, pero en el fondo, si soy completamente honesto, me encantaría que así fuera.' },
  { delay: 4.0,  text: 'Tal vez estés mejor ahora. Tal vez estés encontrando la paz que tanto necesitabas, y si es así, me alegra. De verdad te deseo que todo te esté saliendo bien, que estés siendo feliz, que nada te pese.' },
  { delay: 5.1,  text: 'Y si algún día llegas a necesitar a alguien con quien hablar, quería que supieras que yo voy a estar aquí. Solo tienes que llamarme.' },
  { delay: 6.0,  text: 'Atte: Iván Torres' },
];

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: `${5 + Math.random() * 90}%`,
  size: 2 + Math.random() * 3,
  duration: 8 + Math.random() * 12,
  delay: Math.random() * 6,
  opacity: 0.15 + Math.random() * 0.3,
}));

export function Welcome({ onNext }) {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [loaded, setLoaded] = useState(false);

  const bgX = useTransform(mouseX, [-1, 1], ['-4%', '4%']);
  const bgY = useTransform(mouseY, [-1, 1], ['-4%', '4%']);
  const heartX = useTransform(mouseX, [-1, 1], ['-18px', '18px']);
  const heartY = useTransform(mouseY, [-1, 1], ['-10px', '10px']);
  const cardX = useTransform(mouseX, [-1, 1], ['-5px', '5px']);
  const cardY = useTransform(mouseY, [-1, 1], ['-4px', '4px']);
  const glowX = useTransform(mouseX, [-1, 1], ['30%', '70%']);
  const glowY = useTransform(mouseY, [-1, 1], ['30%', '70%']);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
      mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  return (
    <div className="welcome-wrapper" ref={containerRef}>
      {/* Fondo fotográfico con parallax */}
      <motion.div
        className="welcome-bg"
        style={{ x: bgX, y: bgY, backgroundImage: `url(${assetUrl('carta-bg.jpg')})` }}
        onLoad={() => setLoaded(true)}
        aria-hidden="true"
      />

      {/* Gradientes de ambiente */}
      <div className="welcome-overlay" aria-hidden="true" />
      <motion.div
        className="welcome-glow"
        style={{ backgroundPosition: `${glowX} ${glowY}` }}
        aria-hidden="true"
      />

      {/* Partículas flotantes */}
      <div className="welcome-particles" aria-hidden="true">
        {PARTICLES.map(p => (
          <motion.span
            key={p.id}
            className="welcome-particle"
            style={{ left: p.x, width: p.size, height: p.size, opacity: p.opacity }}
            animate={{ y: [0, -120, 0], opacity: [p.opacity, p.opacity * 0.3, p.opacity] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Corazón decorativo */}
      <motion.div
        className="welcome-heart"
        style={{ x: heartX, y: heartY }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.13, 0.2, 0.13] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c8a0b0" />
              <stop offset="100%" stopColor="#7a6070" />
            </linearGradient>
          </defs>
          <path fill="url(#heartGrad)" d="M50 85 C50 85 5 52 5 25 C5 10 17 2 30 2 C38 2 45 7 50 13 C55 7 62 2 70 2 C83 2 95 10 95 25 C95 52 50 85 50 85Z" />
        </svg>
      </motion.div>

      {/* Carta */}
      <div className="welcome-stage">
        <motion.div
          className="welcome-letter"
          style={{ x: cardX, y: cardY }}
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Línea decorativa superior */}
          <div className="letter-top-rule" aria-hidden="true">
            <span className="rule-line" />
            <span className="rule-diamond">◆</span>
            <span className="rule-line" />
          </div>

          {/* Encabezado con fecha */}
          <motion.div
            className="letter-header"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="letter-date">Diciembre, 2026</span>
          </motion.div>

          {/* Cuerpo de la carta */}
          <div className="letter-body">
            {LETTER_LINES.map((line, i) => (
              <motion.p
                key={i}
                className={
                  i === 0
                    ? 'letter-salute'
                    : i === LETTER_LINES.length - 1
                    ? 'letter-sign'
                    : 'letter-para'
                }
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: line.delay, duration: 0.8, ease: 'easeOut' }}
              >
                {line.text}
              </motion.p>
            ))}
          </div>

          {/* Sello / divider */}
          <motion.div
            className="letter-seal-row"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 6.6, duration: 0.7, ease: 'backOut' }}
            aria-hidden="true"
          >
            <span className="seal-line" />
            <span className="seal-icon">♥</span>
            <span className="seal-line" />
          </motion.div>

          {/* Acciones */}
          <motion.div
            className="letter-actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 7.1, duration: 0.7 }}
          >
            <button
              className="letter-btn-ghost"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Leer de nuevo
            </button>
            <button className="letter-btn-primary" onClick={onNext}>
              <span>Ver la experiencia</span>
              <span className="btn-arrow">→</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
