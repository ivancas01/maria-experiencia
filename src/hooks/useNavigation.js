import { useCallback } from 'react';
import { CHAPTERS } from '../data/chapters.js';
import { usePersistedState } from './usePersistedState.js';

export function useNavigation() {
  const [currentIndex, setCurrentIndex] = usePersistedState('nav_index', 0);

  const goTo = useCallback((index) => {
    if (index >= 0 && index < CHAPTERS.length) {
      setCurrentIndex(index);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);
  const restart = useCallback(() => {
    try {
      localStorage.removeItem('nav_index');
      localStorage.removeItem('chapter_states');
    } catch {}
    goTo(0);
  }, [goTo]);

  return {
    currentIndex,
    currentChapter: CHAPTERS[currentIndex],
    total: CHAPTERS.length,
    isFirst: currentIndex === 0,
    isLast: currentIndex === CHAPTERS.length - 1,
    goTo,
    next,
    prev,
    restart,
  };
}
