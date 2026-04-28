import { useEffect, useState } from 'react';
import client from '../api/client';

const PlaylistPanel = () => {
  const [playlists, setPlaylists] = useState([]);
  const [name, setName] = useState('');

  const load = () => {
    client
      .get('/playlists')
      .then((res) => setPlaylists(res.data))
      .catch(() => setPlaylists([]));
  };

  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    if (!name.trim()) return;
    await client.post('/playlists', { name });
    setName('');
    load();
  };

  return (
    <section>
      <h2>Your Playlists</h2>
      <div className="playlist-create">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New playlist" />
        <button onClick={create}>Create</button>
      </div>
      <ul>
        {playlists.map((playlist) => (
          <li key={playlist._id}>{playlist.name}</li>
        ))}
      </ul>
    </section>
  );
};

export default PlaylistPanel;
