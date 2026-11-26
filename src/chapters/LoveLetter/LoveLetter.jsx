import { motion } from 'framer-motion';
import { Envelope } from '../../components/Envelope/Envelope.jsx';
import './LoveLetter.css';

export function LoveLetter() {
  return (
    <div className="chapter-wrapper bg-gradient-rose">
      <div className="chapter-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="questions-header">
            <span className="chapter-number">08</span>
            <h2>Hasta donde te quiero</h2>
            <p className="questions-subtitle">La Rondalla de Saltillo · Una carta para ti</p>
          </div>

          <div className="loveletter-container">
            <Envelope>
              <div className="letter-inner">
                <p className="letter-salute">María,</p>

                <p className="letter-paragraph">
                  Quizá no sea el mejor escribiendo, pero quiero que entiendas que no me arrepiento nada el dia que te escribi por primera vez.

                  Quizás no imaginas lo bonito que puede llegar a ser coincidir con alguien de esa manera.
                  A veces una persona aparece y, sin necesidad de grandes acontecimientos,
                  comienza a ocupar un lugar especial en nuestros pensamientos.
                </p>

                <p className="letter-paragraph">
                  En este punto no se que somos o que no somos, no pienso en el futuro y mucho menos en el pasado, solo se que estas en mi presente y es suficiente para estar agradecido con la vida por eso.
                </p>

                <p className="letter-paragraph">
                  La noche en que nos vimos por primera vez, siempre será mi momento favorito de este año. Aquel dia quedé perdido con lo hermosa que te veias y los hermosos ojos que se te veian.
                </p>

                <p className="letter-paragraph">
                  Gracias por convertirte en una de esas personas que hacen
                  que algunos días sean diferentes.
                </p>

                <div className="letter-signature">
                  <span className="letter-closing">Con cariño,</span>
                  <span className="letter-name">Spider-man 🕷️</span>
                </div>
              </div>
            </Envelope>

            <motion.p
              className="loveletter-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Cuando estés lista, puedes escuchar la canción con el reproductor en la parte superior.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
