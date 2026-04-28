import { useEffect, useMemo } from 'react';
import client from '../api/client';
import { usePlayer } from '../contexts/PlayerContext';

const SongList = ({ query }) => {
  const { songs, setSongs, playSong } = usePlayer();

  useEffect(() => {
    client.get('/songs', { params: { q: query } }).then((res) => setSongs(res.data));
  }, [query, setSongs]);

  const rows = useMemo(() => songs, [songs]);

  return (
    <section>
      <h2>Tracks</h2>
      <div className="song-grid">
        {rows.map((song, index) => (
          <div className="song-card" key={song._id}>
            <h3>{song.title}</h3>
            <p>{song.artist}</p>
            <p>{song.genre}</p>
            <button onClick={() => playSong(index)}>Play</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SongList;
