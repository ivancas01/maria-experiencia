import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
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

export function Welcome({ onNext }) {
  const [phase, setPhase] = useState('letter'); // 'letter' | 'done'
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const bgX = useTransform(mouseX, [-1, 1], ['-3%', '3%']);
  const bgY = useTransform(mouseY, [-1, 1], ['-3%', '3%']);
  const heartX = useTransform(mouseX, [-1, 1], ['-12px', '12px']);
  const heartY = useTransform(mouseY, [-1, 1], ['-8px', '8px']);
  const cardX = useTransform(mouseX, [-1, 1], ['-4px', '4px']);
  const cardY = useTransform(mouseY, [-1, 1], ['-3px', '3px']);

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
      {/* Fondo con parallax */}
      <motion.div
        className="welcome-bg"
        style={{ x: bgX, y: bgY, backgroundImage: `url(${assetUrl('carta-bg.jpg')})` }}
        aria-hidden="true"
      />
      <div className="welcome-overlay" aria-hidden="true" />

      {/* Corazón gris parallax */}
      <motion.div
        className="welcome-heart"
        style={{ x: heartX, y: heartY }}
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 85 C50 85 5 52 5 25 C5 10 17 2 30 2 C38 2 45 7 50 13 C55 7 62 2 70 2 C83 2 95 10 95 25 C95 52 50 85 50 85Z" />
        </svg>
      </motion.div>

      {/* Carta */}
      <div className="welcome-stage">
        <motion.div
          className="welcome-letter card"
          style={{ x: cardX, y: cardY }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <div className="letter-top-accent" aria-hidden="true">
            <span>✦</span><span>✧</span><span>✦</span>
          </div>

          <div className="letter-body">
            {LETTER_LINES.map((line, i) => (
              <motion.p
                key={i}
                className={i === 0 ? 'letter-salute' : i === LETTER_LINES.length - 1 ? 'letter-sign' : 'letter-para'}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: line.delay, duration: 0.7, ease: 'easeOut' }}
              >
                {line.text}
              </motion.p>
            ))}
          </div>

          <motion.div
            className="letter-divider"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 6.6, duration: 0.6 }}
            aria-hidden="true"
          />

          <motion.div
            className="letter-actions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 7.0, duration: 0.6 }}
          >
            <button
              className="btn btn-ghost letter-btn-repeat"
              onClick={() => {
                /* reload the letter animation by forcing remount via key —
                   simplest: scroll to top of card */
                containerRef.current?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Leer de nuevo
            </button>
            <button
              className="btn btn-primary letter-btn-next"
              onClick={onNext}
            >
              Ver la experiencia →
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
