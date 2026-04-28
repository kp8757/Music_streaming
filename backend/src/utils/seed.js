import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import Song from '../models/Song.js';
import User from '../models/User.js';
import Playlist from '../models/Playlist.js';

dotenv.config();

const run = async () => {
  await connectDB();
  await Promise.all([Song.deleteMany({}), User.deleteMany({}), Playlist.deleteMany({})]);

  const password = await bcrypt.hash('password123', 10);
  const demoUser = await User.create({
    name: 'Demo User',
    email: 'demo@spotifyclone.dev',
    password,
    subscriptionType: 'premium'
  });

  const songs = await Song.insertMany([
    {
      title: 'Neon Nights',
      artist: 'Synth Pulse',
      album: 'Retro Future',
      genre: 'Synthwave',
      duration: 220,
      filePath: '/uploads/demo1.mp3',
      uploadedBy: demoUser._id,
      likes: 12
    },
    {
      title: 'Lo-Fi Rain',
      artist: 'Study Session',
      album: 'Coffee Beats',
      genre: 'Lo-Fi',
      duration: 190,
      filePath: '/uploads/demo2.mp3',
      uploadedBy: demoUser._id,
      likes: 8
    }
  ]);

  await Playlist.create({
    name: 'Focus Mix',
    user: demoUser._id,
    songs: songs.map((song) => song._id)
  });

  console.log('Seed data created');
  process.exit(0);
};

run();
