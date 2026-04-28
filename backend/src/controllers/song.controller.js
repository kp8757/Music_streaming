import Song from '../models/Song.js';
import User from '../models/User.js';
import { notificationSubject } from '../services/notifications/notification.observer.js';
import {
  GenreBasedStrategy,
  RecommendationContext,
  TrendingStrategy
} from '../services/recommendations/recommendation.strategy.js';

export const uploadSong = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No MP3 file uploaded' });

  const song = await Song.create({
    ...req.body,
    filePath: `/uploads/${req.file.filename}`,
    uploadedBy: req.user.id
  });

  notificationSubject.notify({ message: `New song uploaded: ${song.title}` });

  return res.status(201).json(song);
};

export const getSongs = async (req, res) => {
  const { q } = req.query;
  const query = q
    ? {
        $or: [
          { title: { $regex: q, $options: 'i' } },
          { artist: { $regex: q, $options: 'i' } },
          { album: { $regex: q, $options: 'i' } }
        ]
      }
    : {};

  const songs = await Song.find(query).sort({ createdAt: -1 });
  return res.json(songs);
};

export const likeSong = async (req, res) => {
  const { id } = req.params;
  const song = await Song.findById(id);
  const user = await User.findById(req.user.id);
  if (!song || !user) return res.status(404).json({ message: 'Song/User not found' });

  const alreadyLiked = user.likedSongs.some((songId) => songId.toString() === id);
  if (!alreadyLiked) {
    user.likedSongs.push(song._id);
    song.likes += 1;
    await Promise.all([user.save(), song.save()]);
  }

  return res.json({ message: 'Song liked', likes: song.likes });
};

export const streamSong = async (req, res) => {
  const song = await Song.findById(req.params.id);
  if (!song) return res.status(404).json({ message: 'Song not found' });

  return res.redirect(song.filePath);
};

export const recommendSongs = async (req, res) => {
  const user = await User.findById(req.user.id).populate('likedSongs');
  const songs = await Song.find();

  const mode = req.query.mode || 'genre';
  const strategy = mode === 'trending' ? new TrendingStrategy() : new GenreBasedStrategy();
  const context = new RecommendationContext(strategy);
  const recommendations = context.execute(songs, user);

  return res.json(recommendations);
};
