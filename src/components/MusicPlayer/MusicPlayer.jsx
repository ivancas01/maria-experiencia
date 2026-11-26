import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';
import './MusicPlayer.css';

export function MusicPlayer({ playing, loading, error, available, volume, onToggle, onVolumeChange }) {
  if (!available && !loading && !error) return null;

  return (
    <motion.div
      className="player"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 30, delay: 1 }}
      role="region"
      aria-label="Reproductor de música"
    >
      <div className="player-inner">
        <div className="player-info">
          <Music size={14} className="player-icon" aria-hidden="true" />
          <div>
            <p className="player-title">Hasta donde te quiero</p>
            <p className="player-artist">La Rondalla de Saltillo</p>
          </div>
        </div>

        <div className="player-controls">
          {loading && <span className="player-loading" aria-live="polite">cargando...</span>}
          {error && <span className="player-error" aria-live="polite">audio no disponible</span>}
          {available && (
            <>
              <div className="player-volume">
                <button
                  className="player-vol-btn"
                  onClick={() => onVolumeChange(volume > 0 ? 0 : 0.7)}
                  aria-label={volume > 0 ? 'Silenciar' : 'Activar sonido'}
                >
                  {volume > 0 ? <Volume2 size={14} /> : <VolumeX size={14} />}
                </button>
                <input
                  type="range"
                  className="player-vol-slider"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={e => onVolumeChange(parseFloat(e.target.value))}
                  aria-label="Volumen"
                />
              </div>
              <button
                className="player-play-btn"
                onClick={onToggle}
                aria-label={playing ? 'Pausar música' : 'Reproducir música'}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
