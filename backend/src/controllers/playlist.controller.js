import Playlist from '../models/Playlist.js';
import User from '../models/User.js';
import { SubscriptionFactory } from '../services/subscriptions/subscription.factory.js';

export const createPlaylist = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const plan = SubscriptionFactory.create(user.subscriptionType);
  const playlistCount = await Playlist.countDocuments({ user: user._id });

  if (playlistCount >= plan.maxPlaylists) {
    return res.status(403).json({
      message: `Playlist limit reached for ${plan.type} plan. Upgrade to premium.`
    });
  }

  const playlist = await Playlist.create({
    name: req.body.name,
    user: user._id,
    songs: req.body.songs || []
  });

  return res.status(201).json(playlist);
};

export const getMyPlaylists = async (req, res) => {
  const playlists = await Playlist.find({ user: req.user.id }).populate('songs');
  return res.json(playlists);
};

export const addSongToPlaylist = async (req, res) => {
  const { playlistId } = req.params;
  const { songId } = req.body;

  const playlist = await Playlist.findOne({ _id: playlistId, user: req.user.id });
  if (!playlist) return res.status(404).json({ message: 'Playlist not found' });

  if (!playlist.songs.includes(songId)) {
    playlist.songs.push(songId);
    await playlist.save();
  }

  return res.json(playlist);
};
