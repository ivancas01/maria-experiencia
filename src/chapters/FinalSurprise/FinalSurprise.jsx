import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { personalityQuestions, colorOptions } from '../../data/questions.js';
import './FinalSurprise.css';

const WHATSAPP_NUMBER = '573224380576';

function buildWhatsAppText(coincidencesState, questionsState) {
  const colorId = questionsState?.color;
  const answers = coincidencesState?.answers || {};
  const colorLabel = colorOptions.find(c => c.id === colorId)?.label;

  const lines = ['Hola Spider-Man 🕷️ aquí están mis respuestas:'];
  lines.push('');
  if (colorLabel) lines.push(`🎨 Color favorito: ${colorLabel}`);
  personalityQuestions.forEach(q => {
    const opt = q.options.find(o => o.id === answers[q.id]);
    lines.push(`\n❓ ${q.question}`);
    lines.push(`➡️ ${opt ? opt.label : 'Sin responder'}`);
  });
  lines.push('');
  lines.push('✨ (enviado desde la experiencia)');
  return lines.join('\n');
}

export function FinalSurprise({ onRestart, answersState }) {
  const [answered, setAnswered] = useState(false);

  const coincidencesState = answersState?.coincidences;
  const questionsState = answersState?.questions;
  const answers = coincidencesState?.answers || {};
  const colorId = questionsState?.color;

  function sendToWhatsApp() {
    const text = buildWhatsAppText(coincidencesState, questionsState);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="chapter-wrapper bg-gradient-warm final-wrapper">
      <div className="chapter-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="final-container"
        >
          <div className="questions-header">
            <span className="chapter-number">09</span>
            <h2>Y antes de terminar...</h2>
          </div>

          <AnimatePresence mode="wait">
            {!answered ? (
              <motion.div
                key="question"
                className="card final-question-card"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <div className="final-sparkles" aria-hidden="true">
                  {['✦', '✧', '✦'].map((s, i) => (
                    <motion.span
                      key={i}
                      animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>

                <p className="final-question">
                  ¿Sabes qué es lo más bonito de haber coincidido contigo?
                </p>

                <div className="final-answer-btns">
                  <button className="btn btn-primary" onClick={() => setAnswered(true)}>
                    Sí, pero quiero leer
                  </button>
                  <button className="btn btn-secondary" onClick={() => setAnswered(true)}>
                    No, ¿qué es?
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="answer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="final-answer-wrapper"
              >
                <div className="card final-answer-card">
                  <motion.p
                    className="final-reveal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    Que entre tantas personas y tantos momentos,
                    <br />
                    tuve la suerte de coincidir esta vida contigo.
                  </motion.p>

                  <motion.div
                    className="final-divider"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    aria-hidden="true"
                  />

                  <motion.p
                    className="final-closing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                  >
                    Gracias por ser parte de una historia que, para mí,
                    comenzó de una manera muy especial.
                  </motion.p>

                  <motion.div
                    className="final-flowers"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2 }}
                    aria-hidden="true"
                  >
                    🌸 ✨ 🌸
                  </motion.div>
                </div>

                {/* Summary + WhatsApp */}
                <motion.div
                  className="card final-summary"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.6, duration: 0.6 }}
                >
                  <p className="summary-label">Tus respuestas del camino</p>

                  <div className="summary-messages">
                    {colorId && (
                      <div className="summary-bubble">
                        <span className="bubble-question">🎨 Color favorito</span>
                        <span className="bubble-answer">
                          {colorOptions.find(c => c.id === colorId)?.emoji}{' '}
                          {colorOptions.find(c => c.id === colorId)?.label}
                        </span>
                      </div>
                    )}
                    {personalityQuestions.map(pq => {
                      const opt = pq.options.find(o => o.id === answers[pq.id]);
                      return (
                        <div key={pq.id} className="summary-bubble">
                          <span className="bubble-question">{pq.question}</span>
                          <span className="bubble-answer">
                            {opt ? opt.label : <em className="bubble-skipped">Sin responder</em>}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="summary-send">
                    <p className="summary-send-label">📲 Enviar respuestas a Spider-Man</p>
                    <button
                      className="btn summary-whatsapp-spiderman"
                      onClick={sendToWhatsApp}
                      aria-label="Enviar respuestas por WhatsApp a Spider-Man"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Enviar a Spider-Man 🕷️
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  className="final-actions"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3.2 }}
                >
                  <button
                    className="btn btn-secondary final-restart"
                    onClick={onRestart}
                    aria-label="Volver al inicio"
                  >
                    <RotateCcw size={16} />
                    Recorrer de nuevo
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
