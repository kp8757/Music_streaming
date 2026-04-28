import { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import PlayerBar from './components/PlayerBar.jsx';
import SongList from './components/SongList.jsx';
import SearchBar from './components/SearchBar.jsx';
import PlaylistPanel from './components/PlaylistPanel.jsx';
import { PlayerProvider } from './contexts/PlayerContext.jsx';

const App = () => {
  const [query, setQuery] = useState('');

  return (
    <PlayerProvider>
      <div className="layout">
        <Sidebar />
        <main className="main-content">
          <header>
            <h1>Spotify Clone</h1>
            <SearchBar query={query} onChange={setQuery} />
          </header>
          <SongList query={query} />
          <PlaylistPanel />
        </main>
        <PlayerBar />
      </div>
    </PlayerProvider>
  );
};

export default App;
