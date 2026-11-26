import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalityQuestions } from '../../data/questions.js';
import './Coincidences.css';

export function Coincidences({ onNext, state, setState }) {
  const [answers, setAnswers] = useState(state?.answers || {});
  const [currentQ, setCurrentQ] = useState(0);
  const [response, setResponse] = useState(null);

  function answer(question, option) {
    const newAnswers = { ...answers, [question.id]: option.id };
    setAnswers(newAnswers);
    setState({ answers: newAnswers });
    setResponse(option.response);
  }

  function advance() {
    setResponse(null);
    if (currentQ < personalityQuestions.length - 1) {
      setCurrentQ(q => q + 1);
    } else {
      onNext();
    }
  }

  const q = personalityQuestions[currentQ];
  const isLast = currentQ === personalityQuestions.length - 1;

  return (
    <div className="chapter-wrapper bg-gradient-warm">
      <div className="chapter-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="questions-header">
            <span className="chapter-number">03</span>
            <h2>Cositas que nunca te pregunté</h2>
            <p className="questions-subtitle">Algunas preguntas sin respuestas incorrectas</p>
          </div>

          <div className="coincidences-progress" aria-label={`Pregunta ${currentQ + 1} de ${personalityQuestions.length}`}>
            {personalityQuestions.map((_, i) => (
              <div key={i} className={`progress-pip ${i <= currentQ ? 'active' : ''}`} aria-hidden="true" />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={q.id}
              className="card coincidences-card"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
            >
              <p className="coincidences-question">{q.question}</p>

              <div className="coincidences-options" role="group" aria-label="Opciones de respuesta">
                {q.options.map(opt => (
                  <button
                    key={opt.id}
                    className={`option-btn ${answers[q.id] === opt.id ? 'selected' : ''}`}
                    onClick={() => answer(q, opt)}
                    aria-pressed={answers[q.id] === opt.id}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <AnimatePresence>
                {response && answers[q.id] && (
                  <motion.div
                    className="coincidences-response"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    role="status"
                    aria-live="polite"
                  >
                    <p>{response}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>

          <div className="coincidences-nav">
            {answers[q.id] ? (
              <button className="btn btn-primary" onClick={advance}>
                {isLast ? 'Continuar →' : 'Siguiente →'}
              </button>
            ) : (
              <button className="btn btn-ghost" onClick={advance}>
                {isLast ? 'Continuar sin responder' : 'Saltar →'}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
