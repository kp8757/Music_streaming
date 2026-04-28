class FreeSubscription {
  constructor() {
    this.type = 'free';
    this.maxPlaylists = 3;
    this.canSkipUnlimited = false;
  }
}

class PremiumSubscription {
  constructor() {
    this.type = 'premium';
    this.maxPlaylists = Infinity;
    this.canSkipUnlimited = true;
  }
}

export class SubscriptionFactory {
  static create(type = 'free') {
    if (type === 'premium') return new PremiumSubscription();
    return new FreeSubscription();
  }
}
