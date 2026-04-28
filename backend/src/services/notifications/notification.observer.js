class NotificationSubject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  notify(payload) {
    this.observers.forEach((observer) => observer.update(payload));
  }
}

class ConsoleNotificationObserver {
  update(payload) {
    console.log(`[Notification] ${payload.message}`);
  }
}

export const notificationSubject = new NotificationSubject();
export const consoleObserver = new ConsoleNotificationObserver();
notificationSubject.subscribe(consoleObserver);
