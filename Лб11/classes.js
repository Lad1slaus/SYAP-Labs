class MediaContent {
  static #createdCount = 0;
  #isAvailable;

  constructor(id, title, duration, filePath) {
    if (typeof title !== 'string' || title.trim() === '') {
      throw new Error('Название не должно быть пустым');
    }
    if (typeof duration !== 'number' || !Number.isFinite(duration) || duration <= 0) {
      throw new Error('Продолжительность должна быть положительным числом');
    }
    MediaContent.#createdCount++;
    this.id = id;
    this.title = title.trim();
    this.duration = duration;
    this.filePath = filePath;
    this.#isAvailable = true;
  }

  get formattedDuration() {
    const total = Math.round(this.duration);
    const minutes = String(Math.floor(total / 60)).padStart(2, '0');
    const seconds = String(total % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

  get isAvailable() {
    return this.#isAvailable;
  }

  set isAvailable(value) {
    if (typeof value === 'boolean') {
      this.#isAvailable = value;
    }
  }

  getInfo() {
    return `${this.title}, ${this.formattedDuration}`;
  }

  static getCreatedCount() {
    return MediaContent.#createdCount;
  }
}

class Track extends MediaContent {
  constructor(id, title, duration, filePath, artist, album, genre, cover) {
    super(id, title, duration, filePath);
    this.artist = artist;
    this.album = album;
    this.genre = genre;
    this.cover = cover;
  }

  getInfo() {
    return `Композиция: ${this.title} — ${this.artist}, ${this.formattedDuration}`;
  }
}

class PodcastEpisode extends MediaContent {
  constructor(id, title, duration, filePath, author, podcastTitle, episodeNumber) {
    super(id, title, duration, filePath);
    this.author = author;
    this.podcastTitle = podcastTitle;
    this.episodeNumber = episodeNumber;
  }

  getInfo() {
    return `Подкаст: ${this.podcastTitle}, выпуск ${this.episodeNumber} — ${this.title}`;
  }
}

class Playlist {
  #items = [];

  // ЛР11, задание 1. Название, описание и тип доступа плейлиста.
  constructor(id, title, description = '', access = 'private') {
    this.id = id;
    this.title = title;
    this.description = description;
    this.access = access;
  }

  addItem(item) {
    if (!(item instanceof MediaContent)) {
      console.log('В плейлист можно добавлять только медиаконтент');
      return false;
    }
    if (this.hasItem(item.id)) {
      return false;
    }
    this.#items.push(item);
    return true;
  }

  removeItem(id) {
    const before = this.#items.length;
    this.#items = this.#items.filter((item) => item.id !== id);
    return this.#items.length < before;
  }

  findItem(id) {
    return this.#items.find((item) => item.id === id);
  }

  hasItem(id) {
    return this.#items.some((item) => item.id === id);
  }

  clear() {
    this.#items = [];
  }

  getTotalDuration() {
    return this.#items.reduce((sum, item) => sum + item.duration, 0);
  }

  get items() {
    return [...this.#items];
  }

  get itemsCount() {
    return this.#items.length;
  }

  // ЛР11, задание 4. Сериализация плейлиста с сохранением только идентификаторов песен.
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      access: this.access,
      trackIds: this.#items.map((item) => item.id)
    };
  }

  // ЛР11, задание 6. Название должно содержать от 2 до 40 символов после обрезки пробелов.
  static isValidTitle(title) {
    return typeof title === 'string' && title.trim().length >= 2 && title.trim().length <= 40;
  }

  // ЛР11, задания 5 и 6. Восстановление экземпляра Playlist и пропуск песен, которых нет в каталоге.
  static fromJSON(data, catalog) {
    if (!Number.isSafeInteger(data?.id) || data.id < 1 || !Playlist.isValidTitle(data.title)) {
      return null;
    }

    const description = typeof data.description === 'string' ? data.description : '';
    const access = data.access === 'public' ? 'public' : 'private';
    const playlist = new Playlist(data.id, data.title.trim(), description, access);

    if (Array.isArray(data.trackIds)) {
      for (const id of data.trackIds) {
        const item = catalog.get(id);
        if (item) {
          playlist.addItem(item);
        }
      }
    }

    return playlist;
  }
}

