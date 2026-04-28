import { Router } from 'express';
import authMiddleware from '../middleware/auth.middleware.js';
import upload from '../middleware/upload.middleware.js';
import {
  getSongs,
  likeSong,
  recommendSongs,
  streamSong,
  uploadSong
} from '../controllers/song.controller.js';

const router = Router();

router.get('/', getSongs);
router.get('/stream/:id', streamSong);
router.get('/recommendations', authMiddleware, recommendSongs);
router.post('/upload', authMiddleware, upload.single('song'), uploadSong);
router.post('/:id/like', authMiddleware, likeSong);

export default router;
