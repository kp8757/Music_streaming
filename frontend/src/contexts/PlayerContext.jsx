import { createContext, useContext, useMemo, useState } from 'react';
import musicPlayer from '../utils/MusicPlayerSingleton';

const PlayerContext = createContext(null);

export const PlayerProvider = ({ children }) => {
  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playSong = (index) => {
    musicPlayer.setQueue(songs);
    musicPlayer.playSongAt(index);
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  const play = () => {
    musicPlayer.play();
    setIsPlaying(true);
  };

  const pause = () => {
    musicPlayer.pause();
    setIsPlaying(false);
  };

  const next = () => {
    musicPlayer.setQueue(songs);
    musicPlayer.next();
    setCurrentIndex((prev) => (prev + 1) % songs.length);
    setIsPlaying(true);
  };

  const previous = () => {
    musicPlayer.setQueue(songs);
    musicPlayer.previous();
    setCurrentIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };

  const value = useMemo(
    () => ({ songs, setSongs, currentIndex, isPlaying, playSong, play, pause, next, previous }),
    [songs, currentIndex, isPlaying]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
};

export const usePlayer = () => useContext(PlayerContext);
