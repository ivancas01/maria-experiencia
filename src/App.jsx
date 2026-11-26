import { useState } from 'react';
import { usePersistedState } from './hooks/usePersistedState.js';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigation } from './hooks/useNavigation.js';
import { useAudio } from './hooks/useAudio.js';
import { assetUrl } from './utils/assetUrl.js';
import { Navigation } from './components/Navigation/Navigation.jsx';
import { MusicPlayer } from './components/MusicPlayer/MusicPlayer.jsx';
import { AudioPrompt } from './components/AudioPrompt/AudioPrompt.jsx';
import { Welcome } from './chapters/Welcome/Welcome.jsx';
import { Questions } from './chapters/Questions/Questions.jsx';
import { Coincidences } from './chapters/Coincidences/Coincidences.jsx';
import { Gallery } from './chapters/Gallery/Gallery.jsx';
import { Reasons } from './chapters/Reasons/Reasons.jsx';
import { SpecialNight } from './chapters/SpecialNight/SpecialNight.jsx';
import { FirstTimes } from './chapters/FirstTimes/FirstTimes.jsx';
import { LoveLetter } from './chapters/LoveLetter/LoveLetter.jsx';
import { FinalSurprise } from './chapters/FinalSurprise/FinalSurprise.jsx';

const pageVariants = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
};

export default function App() {
  const nav = useNavigation();
  const audio = useAudio(assetUrl('audio/hasta-donde-te-quiero.mp3'));
  const [showAudioPrompt, setShowAudioPrompt] = useState(true);

  function handleAudioAccept() {
    setShowAudioPrompt(false);
    audio.toggle();
  }

  function handleAudioDecline() {
    setShowAudioPrompt(false);
  }

  // Per-chapter state storage — persisted across reloads
  const [chapterStates, setChapterStates] = usePersistedState('chapter_states', {});

  function setChapterState(chapterSlug, data) {
    setChapterStates(prev => ({ ...prev, [chapterSlug]: { ...prev[chapterSlug], ...data } }));
  }

  const chapters = [
    <Welcome key="welcome" onNext={nav.next} />,
    <Questions
      key="questions"
      onNext={nav.next}
      state={chapterStates['questions']}
      setState={d => setChapterState('questions', d)}
    />,
    <Coincidences
      key="coincidences"
      onNext={nav.next}
      state={chapterStates['coincidences']}
      setState={d => setChapterState('coincidences', d)}
    />,
    <Gallery key="gallery" />,
    <Reasons key="reasons" />,
    <SpecialNight key="special-night" />,
    <FirstTimes key="first-times" />,
    <LoveLetter key="love-letter" />,
    <FinalSurprise
      key="final"
      onRestart={() => { setChapterStates({}); nav.restart(); }}
      answersState={chapterStates}
    />,
  ];

  return (
    <>
      <AudioPrompt
        visible={showAudioPrompt && audio.available}
        onAccept={handleAudioAccept}
        onDecline={handleAudioDecline}
      />

      <MusicPlayer
        playing={audio.playing}
        loading={audio.loading}
        error={audio.error}
        available={audio.available}
        volume={audio.volume}
        onToggle={audio.toggle}
        onVolumeChange={audio.setVolume}
      />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={nav.currentIndex}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {chapters[nav.currentIndex]}
          </motion.div>
        </AnimatePresence>
      </main>

      {nav.currentIndex > 0 && (
        <Navigation
          currentIndex={nav.currentIndex}
          total={nav.total}
          onPrev={nav.prev}
          onNext={nav.next}
          isFirst={nav.isFirst}
          isLast={nav.isLast}
        />
      )}
    </>
  );
}
