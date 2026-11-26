import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryItems } from '../../data/gallery.js';
import { Modal } from '../../components/Modal/Modal.jsx';
import { assetUrl } from '../../utils/assetUrl.js';
import './Gallery.css';

export function Gallery() {
  const [revealed, setRevealed] = useState(0); // how many have been "dealt"
  const [showGrid, setShowGrid] = useState(false);
  const [selected, setSelected] = useState(null);

  const total = galleryItems.length;
  const allRevealed = revealed >= total;

  function handleClick() {
    if (allRevealed) return;
    const next = revealed + 1;
    setRevealed(next);
    if (next >= total) {
      setTimeout(() => setShowGrid(true), 500);
    }
  }

  return (
    <div className="chapter-wrapper bg-gradient-rose">
      <div className="chapter-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="questions-header">
            <span className="chapter-number">04</span>
            <h2>Un pequeño álbum</h2>
            <p className="questions-subtitle">Algunos recuerdos no los plasmamos en fotos, pero los recuerdo perfectamente.</p>
          </div>

          <AnimatePresence mode="wait">
            {!showGrid ? (
              <motion.div
                key="stack"
                className="gallery-stack-wrapper"
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <div
                  className="gallery-stack"
                  onClick={handleClick}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleClick()}
                  aria-label={allRevealed ? 'Todas las fotos reveladas' : `Ver siguiente foto (${revealed + 1} de ${total})`}
                >
                  {galleryItems.map((item, i) => {
                    const isDealt = i < revealed;
                    const stackOffset = (total - 1 - i) * 3;

                    return (
                      <motion.div
                        key={item.id}
                        className="gallery-stack-card"
                        initial={false}
                        animate={
                          isDealt
                            ? { x: 500, y: -100, rotate: 15, opacity: 0, scale: 0.8 }
                            : {
                              x: 0,
                              y: stackOffset,
                              rotate: item.rotation * (i % 2 === 0 ? 1 : -1),
                              opacity: i > revealed + 2 ? 0 : 1 - (i - revealed) * 0.15,
                              scale: 1 - (i - revealed) * 0.04,
                              zIndex: total - i,
                            }
                        }
                        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                      >
                        <div className="gallery-stack-frame">
                          {item.src ? (
                            <img src={assetUrl(item.src)} alt={item.alt} className="gallery-stack-img" />
                          ) : (
                            <div className="gallery-stack-placeholder">
                              <span>📷</span>
                              <p>Foto por agregar</p>
                            </div>
                          )}
                        </div>
                        <div className="gallery-stack-meta">
                          <p className="gallery-stack-caption">{item.caption}</p>
                          <span className="gallery-stack-date">{item.date}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="gallery-stack-hint" aria-live="polite">
                  {allRevealed ? (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      Organizando el álbum...
                    </motion.span>
                  ) : (
                    <span>
                      Toca para ver la siguiente · {revealed + 1} / {total}
                    </span>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="gallery-grid" role="list">
                  {galleryItems.map((item, i) => (
                    <motion.div
                      key={item.id}
                      role="listitem"
                      initial={{ opacity: 0, y: 20, rotate: item.rotation }}
                      animate={{ opacity: 1, y: 0, rotate: item.rotation }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                    >
                      <button
                        className="photo-card-grid"
                        onClick={() => setSelected(item)}
                        aria-label={`Ver foto: ${item.caption}`}
                        style={{ '--rotation': `${item.rotation}deg` }}
                      >
                        <div className="photo-grid-frame">
                          {item.src ? (
                            <img src={assetUrl(item.src)} alt={item.alt} className="photo-grid-img" />
                          ) : (
                            <div className="gallery-stack-placeholder">
                              <span>📷</span>
                            </div>
                          )}
                        </div>
                        <div className="gallery-stack-meta">
                          <p className="gallery-stack-caption">{item.caption}</p>
                          <span className="gallery-stack-date">{item.date}</span>
                        </div>
                      </button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.caption}>
        {selected && (
          <div className="gallery-modal">
            <div className="gallery-modal-frame">
              {selected.src ? (
                <img src={assetUrl(selected.src)} alt={selected.alt} className="gallery-modal-img" />
              ) : (
                <div className="gallery-stack-placeholder">
                  <span>📷</span>
                  <p>Fotografía por agregar</p>
                </div>
              )}
            </div>
            <div className="gallery-modal-meta">
              <p className="gallery-modal-caption">{selected.caption}</p>
              <span className="gallery-modal-date">{selected.date}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
