# Spotify Clone (React + Node.js + Express + MongoDB)

A full-stack Spotify-style music streaming app with JWT auth, MP3 uploads/streaming, playlists, likes, search, and design patterns.

## Tech Stack
- **Frontend:** React + Vite
- **Backend:** Node.js + Express (MVC)
- **Database:** MongoDB + Mongoose

## Implemented Features
- User registration/login with JWT
- Upload MP3 songs to `backend/uploads`
- Stream songs from static uploads
- Playlist creation and song management
- Play/Pause/Next/Previous controls
- Search songs by title/artist/album
- Like/favorite songs
- Recommendation engine using **Strategy pattern**
- Notification system using **Observer pattern**
- Subscription plans using **Factory pattern** (Free/Premium)
- Music player logic via **Singleton pattern**
- Dark Spotify-like responsive UI with sidebar and player bar

## Folder Structure
```text
Music_streaming/
├── backend/
│   ├── sample-data/
│   │   └── songs.json
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── playlist.controller.js
│   │   │   ├── song.controller.js
│   │   │   └── user.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── upload.middleware.js
│   │   ├── models/
│   │   │   ├── Playlist.js
│   │   │   ├── Song.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── playlist.routes.js
│   │   │   ├── song.routes.js
│   │   │   └── user.routes.js
│   │   ├── services/
│   │   │   ├── notifications/notification.observer.js
│   │   │   ├── recommendations/recommendation.strategy.js
│   │   │   └── subscriptions/subscription.factory.js
│   │   ├── utils/seed.js
│   │   ├── app.js
│   │   └── server.js
│   ├── uploads/
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/client.js
│   │   ├── components/
│   │   │   ├── PlayerBar.jsx
│   │   │   ├── PlaylistPanel.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── SongList.jsx
│   │   ├── contexts/PlayerContext.jsx
│   │   ├── styles/theme.css
│   │   ├── utils/MusicPlayerSingleton.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Local Setup
### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Sample Credentials
- Email: `demo@spotifyclone.dev`
- Password: `password123`

## Key API Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/songs?q=searchTerm`
- `POST /api/songs/upload` (multipart, field: `song`)
- `GET /api/songs/stream/:id`
- `POST /api/songs/:id/like`
- `GET /api/songs/recommendations?mode=genre|trending`
- `GET /api/playlists`
- `POST /api/playlists`
- `POST /api/playlists/:playlistId/songs`

## Notes
- Place MP3 files in request upload to persist under `backend/uploads`.
- Free plan users can create up to 3 playlists; premium users are unlimited.
