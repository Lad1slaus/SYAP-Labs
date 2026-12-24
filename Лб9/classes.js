class MediaContent {
  static #createdCount = 0;
  #isAvailable;

  constructor(title, duration, filePath) {
    if (typeof title !== 'string' || title.trim() === '') {
      throw new Error('Название не должно быть пустым');
    }
    if (typeof duration !== 'number' || !Number.isFinite(duration) || duration <= 0) {
      throw new Error('Продолжительность должна быть положительным числом');
    }
    MediaContent.#createdCount++;
    this.id = MediaContent.#createdCount;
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
  constructor(title, duration, filePath, artist, album, genre, cover) {
    super(title, duration, filePath);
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
  constructor(title, duration, filePath, author, podcastTitle, episodeNumber) {
    super(title, duration, filePath);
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

  constructor(id, title) {
    this.id = id;
    this.title = title;
  }

  addItem(item) {
    if (!(item instanceof MediaContent)) {
      console.log('В плейлист можно добавлять только медиаконтент');
      return false;
    }
    if (this.#items.includes(item)) {
      console.log(`Элемент "${item.title}" уже есть в плейлисте`);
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
}

// Проигрыватель из ЛР8 (задача 4) — поведение сохранено
class Player {
  #queue = [];
  #index = 0;
  #volume = 50;
  #status = 'остановлен';

  get currentItem() {
    return this.#queue[this.#index];
  }

  get status() {
    const name = this.currentItem ? this.currentItem.title : 'ничего';
    return `Статус: ${this.#status}, элемент: ${name}, громкость: ${this.#volume}`;
  }

  get volume() {
    return this.#volume;
  }

  set volume(value) {
    if (Number.isInteger(value) && value >= 0 && value <= 100) {
      this.#volume = value;
      console.log(`Громкость: ${value}`);
    } else {
      console.log('Громкость должна быть целым числом от 0 до 100');
    }
  }

  loadPlaylist(playlist) {
    this.#queue = playlist.items;
    this.#index = 0;
    this.#status = 'остановлен';
    console.log(`Загружен плейлист "${playlist.title}"`);
  }

  play() {
    const item = this.currentItem;
    if (!item) {
      console.log('Нет элементов для воспроизведения');
    } else if (!item.isAvailable) {
      console.log(`Элемент "${item.title}" недоступен`);
    } else {
      this.#status = 'воспроизведение';
      console.log(`Воспроизведение: ${item.getInfo()}`);
    }
  }

  pause() {
    this.#status = 'пауза';
    console.log('Пауза');
  }

  next() {
    if (this.#queue.length === 0) {
      return;
    }
    this.#index = (this.#index + 1) % this.#queue.length;
    console.log(`Следующий: ${this.currentItem.title}`);
  }

  previous() {
    if (this.#queue.length === 0) {
      return;
    }
    this.#index = (this.#index - 1 + this.#queue.length) % this.#queue.length;
    console.log(`Предыдущий: ${this.currentItem.title}`);
  }
}
