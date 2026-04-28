import mongoose from 'mongoose';

const songSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    artist: { type: String, required: true },
    album: { type: String, default: 'Single' },
    genre: { type: String, default: 'Unknown' },
    duration: { type: Number, default: 0 },
    filePath: { type: String, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    likes: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Song', songSchema);
