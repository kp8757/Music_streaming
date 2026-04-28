import { usePlayer } from '../contexts/PlayerContext';

const PlayerBar = () => {
  const { songs, currentIndex, isPlaying, play, pause, next, previous } = usePlayer();
  const current = songs[currentIndex];

  return (
    <footer className="player-bar">
      <div>{current ? `${current.title} • ${current.artist}` : 'Pick a song'}</div>
      <div className="controls">
        <button onClick={previous}>Prev</button>
        {isPlaying ? <button onClick={pause}>Pause</button> : <button onClick={play}>Play</button>}
        <button onClick={next}>Next</button>
      </div>
    </footer>
  );
};

export default PlayerBar;
