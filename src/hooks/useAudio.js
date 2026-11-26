import { useState, useEffect, useRef, useCallback } from 'react';

export function useAudio(src) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [volume, setVolumeState] = useState(0.7);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (!src) {
      setAvailable(false);
      return;
    }

    const audio = new Audio();
    audioRef.current = audio;
    audio.volume = volume;
    audio.loop = true;

    const handleCanPlay = () => { setLoading(false); setAvailable(true); setError(false); };
    const handleError = () => { setLoading(false); setError(true); setAvailable(false); };
    const handleWaiting = () => setLoading(true);
    const handleEnded = () => setPlaying(false);

    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('error', handleError);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('ended', handleEnded);

    setLoading(true);
    audio.src = src;
    audio.load();

    return () => {
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
    };
  }, [src]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !available) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => setError(true));
    }
  }, [playing, available]);

  const setVolume = useCallback((v) => {
    setVolumeState(v);
    if (audioRef.current) audioRef.current.volume = v;
  }, []);

  return { playing, loading, error, available, volume, toggle, setVolume };
}
