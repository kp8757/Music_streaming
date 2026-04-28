class MusicPlayerSingleton {
  static instance;

  constructor() {
    if (MusicPlayerSingleton.instance) return MusicPlayerSingleton.instance;

    this.audio = new Audio();
    this.queue = [];
    this.currentIndex = 0;
    MusicPlayerSingleton.instance = this;
  }

  setQueue(queue) {
    this.queue = queue;
    this.currentIndex = 0;
  }

  playSongAt(index) {
    if (!this.queue[index]) return;
    this.currentIndex = index;
    this.audio.src = `http://localhost:5000${this.queue[index].filePath}`;
    this.audio.play();
  }

  play() {
    this.audio.play();
  }

  pause() {
    this.audio.pause();
  }

  next() {
    const nextIndex = (this.currentIndex + 1) % this.queue.length;
    this.playSongAt(nextIndex);
  }

  previous() {
    const prevIndex = (this.currentIndex - 1 + this.queue.length) % this.queue.length;
    this.playSongAt(prevIndex);
  }
}

const musicPlayer = new MusicPlayerSingleton();
Object.freeze(musicPlayer);

export default musicPlayer;
