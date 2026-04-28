import User from '../models/User.js';

export const getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select('-password').populate('likedSongs');
  if (!user) return res.status(404).json({ message: 'User not found' });
  return res.json(user);
};
