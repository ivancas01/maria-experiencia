import { motion } from 'framer-motion';
import { assetUrl } from '../../utils/assetUrl.js';
import './PhotoCard.css';

export function PhotoCard({ item, onClick, index }) {
  return (
    <motion.button
      className="photo-card"
      style={{ '--rotation': `${item.rotation}deg` }}
      initial={{ opacity: 0, y: 30, rotate: item.rotation }}
      animate={{ opacity: 1, y: 0, rotate: item.rotation }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(item)}
      aria-label={`Ver foto: ${item.caption}`}
    >
      <div className="photo-frame">
        {item.src ? (
          <img src={assetUrl(item.src)} alt={item.alt} className="photo-img" loading="lazy" />
        ) : (
          <div className="photo-placeholder" aria-label={item.alt}>
            <span className="placeholder-icon">📷</span>
            <span className="placeholder-text">Foto por agregar</span>
          </div>
        )}
      </div>
      <div className="photo-meta">
        <p className="photo-caption">{item.caption}</p>
        <span className="photo-date">{item.date}</span>
      </div>
    </motion.button>
  );
}
