//зд 1
class MediaContent {
  static #count = 0;
  #isAvailable = true;

  constructor(title, duration, filePath) {
    if (!title || title.trim() === '') {
      throw new Error('Название не должно быть пустым');
    }
    if (typeof duration !== 'number' || duration <= 0) {
      throw new Error('Продолжительность должна быть положительным числом');
    }
    this.id = ++MediaContent.#count;
    this.title = title;
    this.duration = duration;
    this.filePath = filePath;
  }

  get formattedDuration() {
    const min = String(Math.floor(this.duration / 60)).padStart(2, '0');
    const sec = String(this.duration % 60).padStart(2, '0');
    return `${min}:${sec}`;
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
    return MediaContent.#count;
  }
}

const base = new MediaContent('Заставка', 205, 'audio/intro.mp3');
console.log(base.getInfo());
base.isAvailable = false;
console.log(base.isAvailable);
try {
  new MediaContent('', 100, 'audio/x.mp3');
} catch (e) {
  console.log(e.message);
}
try {
  new MediaContent('Тест', -5, 'audio/x.mp3');
} catch (e) {
  console.log(e.message);
}
console.log(MediaContent.getCreatedCount());

//зд 2
class Track extends MediaContent {
  constructor(title, duration, filePath, artist, album, genre) {
    super(title, duration, filePath);
    this.artist = artist;
    this.album = album;
    this.genre = genre;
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
const track1 = new Track('Can You Feel My Heart', 205, 'audio/can-you-feel-my-heart.mp3', 'Bring Me the Horizon', 'Sempiternal', 'Metalcore');
const track2 = new Track('Another Life', 242, 'audio/another-life.mp3', 'Motionless in White', 'Disguise', 'Metalcore');
const track3 = new Track('Everything is fine', 215, 'audio/Everything-is-fine.mp3', 'Paleface Swiss', 'Fear & Dagger', 'Deathcore');
const track4 = new Track('You Only Live Once', 213, 'audio/you-only-live-once.mp3', 'Suicide Silence', 'The Black Crown', 'Deathcore');
const track5 = new Track('Hostage', 224, 'audio/hostage.mp3', 'Chelsea Grin', 'Evolve', 'Deathcore');

const episode1 = new PodcastEpisode(
  'История металкора: от хардкора до стадионов',
  1820,
  'audio/metalcast-12.mp3',
  'Иван Петров',
  'Metal Inside',
  12
);
const episode2 = new PodcastEpisode(
  'Дэткор: вокал, брейкдауны и сцена',
  1650,
  'audio/metalcast-13.mp3',
  'Иван Петров',
  'Metal Inside',
  13
);
console.log(track1.getInfo());
console.log(episode1.getInfo());
console.log(track1 instanceof MediaContent, episode1 instanceof MediaContent);

//зд 3
class Playlist {
  #items = [];

  constructor(id, title) {
    this.id = id;
    this.title = title;
  }

  addItem(item) {
    if (!(item instanceof MediaContent)) {
      console.log('В плейлист можно добавлять только медиаконтент');
    } else if (this.#items.includes(item)) {
      console.log(`Элемент "${item.title}" уже есть в плейлисте`);
    } else {
      this.#items.push(item);
    }
  }

  removeItem(id) {
    this.#items = this.#items.filter((item) => item.id !== id);
  }

  findItem(id) {
    return this.#items.find((item) => item.id === id);
  }

  hasItem(id) {
    return this.findItem(id) !== undefined;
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

const playlist1 = new Playlist(1, 'Для работы');
const playlist2 = new Playlist(2, 'Подкасты и музыка');

[track1, track2, track3, track4].forEach((t) => playlist1.addItem(t));
[track5, episode1, episode2].forEach((t) => playlist2.addItem(t));

console.log(playlist1.itemsCount, playlist2.itemsCount);
playlist1.addItem(track1);
playlist1.addItem({ title: 'Подделка' });
console.log(playlist1.hasItem(track2.id), playlist1.findItem(track3.id).getInfo());
playlist1.removeItem(track4.id);
console.log(playlist1.itemsCount);
const copy = playlist1.items;
copy.pop();
console.log(copy.length, playlist1.itemsCount);
console.log(playlist1.getTotalDuration());
playlist2.clear();
console.log(playlist2.itemsCount);
[track5, episode1, episode2].forEach((t) => playlist2.addItem(t));

//зд 4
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
    this.#index = (this.#index + 1) % this.#queue.length;
    console.log(`Следующий: ${this.currentItem.title}`);
  }

  previous() {
    this.#index = (this.#index - 1 + this.#queue.length) % this.#queue.length;
    console.log(`Предыдущий: ${this.currentItem.title}`);
  }
}

const player = new Player();
console.log(player.status);
player.loadPlaylist(playlist1);
player.play();
player.next();
player.next();
player.pause();
player.previous();
player.volume = 80;
player.volume = 150;
console.log(player.status);
track5.isAvailable = false;
player.loadPlaylist(playlist2);
player.play();
track5.isAvailable = true;

//зд 5
const mediaList = [track1, track2, episode1, track3, episode2, track5];
mediaList.forEach((item) => console.log(item.getInfo()));