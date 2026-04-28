import { Router } from 'express';
import authMiddleware from '../middleware/auth.middleware.js';
import {
  addSongToPlaylist,
  createPlaylist,
  getMyPlaylists
} from '../controllers/playlist.controller.js';

const router = Router();

router.use(authMiddleware);
router.get('/', getMyPlaylists);
router.post('/', createPlaylist);
router.post('/:playlistId/songs', addSongToPlaylist);

export default router;
