export class RecommendationStrategy {
  recommend(_songs, _user) {
    throw new Error('implement recommend method');
  }
}

export class GenreBasedStrategy extends RecommendationStrategy {
  recommend(songs, user) {
    const favoriteGenres = new Set(user.likedSongs.map((song) => song.genre));
    return songs.filter((song) => favoriteGenres.has(song.genre)).slice(0, 10);
  }
}

export class TrendingStrategy extends RecommendationStrategy {
  recommend(songs) {
    return [...songs].sort((a, b) => b.likes - a.likes).slice(0, 10);
  }
}

export class RecommendationContext {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  execute(songs, user) {
    return this.strategy.recommend(songs, user);
  }
}
