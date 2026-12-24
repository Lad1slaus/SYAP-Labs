// ЛР10, задания 2, 3 и 6. 
class Player {
  #queue = [];
  #index = 0;
  #volume = 50;
  #status = 'остановлен';
  #position = 0;
  #timer = null;
  #audio = new Audio();
  #onChange;

  constructor(onChange) {
    this.#onChange = onChange;
    this.#audio.preload = 'metadata';
    this.#audio.volume = this.#volume / 100;
    this.#audio.addEventListener('loadedmetadata', () => this.#onChange());
    this.#audio.addEventListener('ended', () => {
      if (this.isPlaying && this.#audio.ended) {
        this.next();
      }
    });
    this.#audio.addEventListener('error', () => {
      if (this.#audio.error && this.isPlaying) {
        this.#showAudioError();
      }
    });
  }

  get currentItem() {
    return this.#queue[this.#index];
  }

  get status() {
    return this.#status;
  }

  get position() {
    if (this.currentItem?.filePath) {
      return Math.floor(this.#audio.currentTime);
    }
    return this.#position;
  }

  get duration() {
    if (this.currentItem?.filePath && Number.isFinite(this.#audio.duration)) {
      return this.#audio.duration;
    }
    return this.currentItem?.duration ?? 0;
  }

  get isPlaying() {
    return this.#timer !== null;
  }

  get volume() {
    return this.#volume;
  }

  set volume(value) {
    if (Number.isInteger(value) && value >= 0 && value <= 100) {
      this.#volume = value;
      this.#audio.volume = value / 100;
    }
    this.#onChange();
  }

  setQueue(items, startId = this.currentItem?.id) {
    const currentItem = this.currentItem;
    this.#queue = items.filter((item) => item.isAvailable);
    const index = this.#queue.findIndex((item) => item.id === startId);

    this.#index = index >= 0 ? index : this.#index % (this.#queue.length || 1);

    if (this.currentItem !== currentItem) {
      this.#loadCurrentItem();
    } else {
      this.#onChange();
    }
  }

  play() {
    const item = this.currentItem;
    if (!item || this.isPlaying) {
      return;
    }

    this.#status = 'воспроизведение';
    const timer = setInterval(() => {
      if (!item.filePath && ++this.#position >= item.duration) {
        this.next();
        return;
      }
      this.#onChange();
    }, 1000);
    this.#timer = timer;

    if (item.filePath) {
      this.#audio.play().catch(() => {
        if (this.#timer === timer) {
          this.#showAudioError();
        }
      });
    }
    this.#onChange();
  }

  pause() {
    if (!this.isPlaying) {
      return;
    }
    this.#stopTimer();
    this.#audio.pause();
    this.#status = 'пауза';
    this.#onChange();
  }

  #stopTimer() {
    if (this.isPlaying) {
      clearInterval(this.#timer);
      this.#timer = null;
    }
  }

  #showAudioError() {
    this.#stopTimer();
    this.#audio.pause();
    this.#status = 'не удалось воспроизвести аудио';
    this.#onChange();
  }

  #loadCurrentItem() {
    const wasPlaying = this.isPlaying;
    this.#stopTimer();
    this.#audio.pause();
    this.#position = 0;

    const path = this.currentItem?.filePath;
    if (path) {
      this.#audio.src = path.split('/').map(encodeURIComponent).join('/');
      this.#audio.load();
    } else if (this.#audio.hasAttribute('src')) {
      this.#audio.removeAttribute('src');
      this.#audio.load();
    }

    if (wasPlaying && this.currentItem) {
      this.play();
    } else {
      this.#status = 'остановлен';
      this.#onChange();
    }
  }

  next() {
    this.#move(1);
  }

  previous() {
    this.#move(-1);
  }

  #move(step) {
    const count = this.#queue.length;
    if (count === 0) {
      return;
    }

    this.#index = (this.#index + step + count) % count;
    this.#loadCurrentItem();
  }
}

// ЛР10. Элементы страницы для событий и обновления интерфейса
const catalogElement = document.querySelector('#catalog');
const catalogCountElement = document.querySelector('#catalog-count');
const searchInput = document.querySelector('.search');
const genreSelect = document.querySelector('.filter');
const sortSelect = document.querySelector('.sort');

const playlistElement = document.querySelector('#playlist');
const playlistStatsElement = document.querySelector('#playlist-stats');

const playerTitleElement = document.querySelector('.player-title');
const playerArtistElement = document.querySelector('.player-artist');
const playerStatusElement = document.querySelector('.player-status');
const playerTimeElement = document.querySelector('.player-time');
const playerProgress = document.querySelector('.player-progress');
const previousButton = document.querySelector('#previous');
const togglePlayButton = document.querySelector('#toggle-play');
const nextButton = document.querySelector('#next');
const playerVolumeInput = document.querySelector('#volume');
const playerVolumeOutput = document.querySelector('.player-volume output');

// Данные каталога и плейлиста
const tracks = [
  new Track(
    'Throne',
    192,
    'song/Bring Me The Horizon - 03. Throne###block_dwn.mp3',
    'Bring Me The Horizon',
    "That's the Spirit",
    'Alternative Rock',
    'img/throne.jpg'
  ),

  new Track(
    'Drown',
    222,
    'song/Bring Me The Horizon - Drown (Re-Recorded).mp3',
    'Bring Me The Horizon',
    "That's the Spirit",
    'Alternative Rock'
  ),

  new Track(
    'Another Life',
    205,
    'song/Motionless In White - Another Life.mp3',
    'Motionless In White',
    'Disguise',
    'Metalcore',
    'img/another-life.jpg'
  ),

  new Track(
    'Brand New Numb',
    222,
    'song/Motionless In White - Brand New Numb.mp3',
    'Motionless In White',
    'Disguise',
    'Metalcore'
  ),

  new Track(
    'Animal I Have Become',
    231,
    'song/Three Days Grace - Animal I Have Become.mp3',
    'Three Days Grace',
    'One-X',
    'Post-grunge'
  ),

  new Track(
    'Pain',
    193,
    'song/Three Days Grace - Pain.mp3',
    'Three Days Grace',
    'One-X',
    'Post-grunge'
  ),

  new Track(
    'Just Pretend',
    205,
    'song/Bad Omens - Just Pretend.mp3',
    'Bad Omens',
    'The Death of Peace of Mind',
    'Metalcore',
    'img/just-pretend.jpg'
  ),

  new Track(
    'Like a Villain',
    211,
    'song/Bad Omens - Like A Villain.mp3',
    'Bad Omens',
    'The Death of Peace of Mind',
    'Metalcore'
  ),

  new Track(
    'Everything is fine',
    217,
    'song/Paleface Swiss - Everything Is Fine.mp3',
    'Paleface Swiss',
    'Cursed',
    'Metalcore',
    'img/love-burns.jpg'
  ),

  new Track(
    'Hatred',
    184,
    'song/Paleface Swiss - Hatred.mp3',
    'Paleface Swiss',
    'Cursed',
    'Metalcore'
  ),

  new Track(
    "The Darkest Place I've Ever Been",
    207,
    null,
    'LANDMVRKS',
    "The Darkest Place I've Ever Been",
    'Metalcore'
  ),
];

for (const track of tracks) {
  track.isAvailable = Boolean(track.filePath);
}

const podcasts = [
  new PodcastEpisode(
    "That's the Spirit: как рождался новый звук",
    1820,
    null,
    'Анна Ковалёва',
    'Звук изнутри',
    12
  ),

  new PodcastEpisode(
    'Metalcore: от хардкора до больших арен',
    2400,
    null,
    'Дмитрий Соколов',
    'Тяжёлый разговор',
    7
  ),

  new PodcastEpisode(
    'Paleface Swiss: за кулисами альбома Cursed',
    1265,
    null,
    'Мария Лебедева',
    'Тяжёлый разговор',
    3
  ),
];

function createElement(tag, className) {
  const element = document.createElement(tag);
  element.className = className;

  return element;
}

function createTextElement(tag, className, text) {
  const element = createElement(tag, className);
  element.textContent = text;

  return element;
}

function createButton(className, text, action) {
  const button = createTextElement('button', className, text);
  button.type = 'button';
  button.dataset.action = action;

  return button;
}

// ЛР9. обложка отсутствует или не загрузилась
function createTrackCover(track) {
  const placeholder = createTextElement('div', 'card-cover card-cover-placeholder', '♪');

  if (!track.cover) {
    return placeholder;
  }

  const cover = createElement('img', 'card-cover');
  cover.alt = `Обложка: ${track.title}`;
  cover.addEventListener('error', () => cover.replaceWith(placeholder));
  cover.src = track.cover;

  return cover;
}

// ЛР9. карточка композиции
function createTrackCard(track) {
  const card = createElement('article', 'card');
  card.dataset.trackId = track.id;

  // ЛР9. альбом не указан
  const albumText = track.album ? `Альбом: ${track.album}` : 'Альбом не указан';

  const body = createElement('div', 'card-body');
  body.append(
    createTextElement('div', 'card-title', track.title),
    createTextElement('div', 'card-artist', track.artist),
    createTextElement('div', 'card-meta', albumText),
    createTextElement('div', 'card-meta', `Жанр: ${track.genre}`),
    createTextElement('div', 'card-meta', `Длительность: ${track.formattedDuration}`)
  );

  const actions = createElement('div', 'card-actions');
  const inPlaylist = myPlaylist.hasItem(track.id);
  const playLabel = track.isAvailable ? catalogPlayLabel(track.id) : 'Нет аудиофайла';
  const playButton = createButton('btn-play', playLabel, 'play');
  playButton.disabled = !track.isAvailable;
  actions.append(
    playButton,
    createButton('btn-playlist', inPlaylist ? 'Удалить из плейлиста' : 'Добавить в плейлист',
      inPlaylist ? 'remove' : 'add')
  );

  card.append(createTrackCover(track), body, actions);

  return card;
}

// ЛР9. вывод каталога
function renderCatalog(items) {
  catalogElement.replaceChildren();
  catalogCountElement.textContent = items.length;

  // ЛР9. каталог пуст
  if (items.length === 0) {
    catalogElement.append(createTextElement('p', 'empty', 'Композиции не найдены'));

    return;
  }

  const fragment = document.createDocumentFragment();
  items.forEach((track) => fragment.append(createTrackCard(track)));

  catalogElement.append(fragment);
}

function formatTime(seconds) {
  const total = Math.round(seconds);
  const minutes = Math.floor(total / 60);
  const rest = String(total % 60).padStart(2, '0');

  return `${minutes}:${rest}`;
}

// ЛР9. вывод плейлиста
function createPlaylistRow(item, number) {
  const row = createElement('li', 'playlist-item');
  row.dataset.trackId = item.id;

  const info = createElement('div', 'playlist-info');
  info.append(
    item.isAvailable
      ? createButton('playlist-title', item.title, 'play')
      : createTextElement('div', 'playlist-artist', `${item.title} — нет аудиофайла`),
    createTextElement('div', 'playlist-artist', item.artist ?? item.author)
  );

  const removeButton = createButton('btn-remove', '✕', 'remove');
  removeButton.title = 'Удалить из плейлиста';
  removeButton.setAttribute('aria-label', `Удалить из плейлиста «${item.title}»`);

  row.append(
    createTextElement('span', 'playlist-number', number),
    info,
    createTextElement('span', 'playlist-duration', item.formattedDuration),
    removeButton
  );

  return row;
}

function renderPlaylist(playlist) {
  playlistElement.replaceChildren();

  const count = playlist.itemsCount;
  const duration = formatTime(playlist.getTotalDuration());

  playlistStatsElement.textContent =
    `Элементов: ${count}, общая продолжительность: ${duration}`;

  // ЛР9. плейлист пуст
  if (count === 0) {
    playlistElement.append(createTextElement('li', 'empty', 'В плейлисте пока нет композиций'));

    return;
  }

  const fragment = document.createDocumentFragment();
  
  playlist.items.forEach((item, index) => {
    fragment.append(createPlaylistRow(item, index + 1));
  });

  playlistElement.append(fragment);
}

// ЛР10, задания 1–3 и 6. 
function catalogPlayLabel(id) {
  const isCurrent = queueSource === 'catalog' && id === player.currentItem?.id;
  return isCurrent && player.isPlaying ? 'Пауза' : 'Воспроизвести';
}

function renderPlayer() {
  const item = player.currentItem;
  const mode = item && !item.filePath ? ' (имитация)' : '';
  const status = `Статус: ${player.status}${mode}`;

  playerTitleElement.textContent = item?.title ?? 'Выберите композицию';
  playerArtistElement.textContent = item?.artist ?? item?.author ?? '';
  if (playerStatusElement.textContent !== status) {
    playerStatusElement.textContent = status;
  }
  playerTimeElement.textContent = `${formatTime(player.position)} / ${formatTime(player.duration)}`;
  playerProgress.max = player.duration || 1;
  playerProgress.value = player.position;

  togglePlayButton.textContent = player.isPlaying ? 'Пауза' : 'Воспроизвести';
  togglePlayButton.disabled = !item;
  previousButton.disabled = !item;
  nextButton.disabled = !item;

  playerVolumeInput.value = player.volume;
  playerVolumeOutput.value = `${player.volume}%`;

  catalogElement.querySelectorAll('.card').forEach((card) => {
    const button = card.querySelector('.btn-play');
    if (button.disabled) {
      return;
    }
    const label = catalogPlayLabel(Number(card.dataset.trackId));
    if (button.textContent !== label) {
      button.textContent = label;
    }
  });
}

// ЛР10, задание 4. Поиск, фильтрация и сортировка
function filterCatalog() {
  const genre = genreSelect.value;
  const items = tracks.filter((track) => {
    const matchesText = track.title.toLowerCase().includes(searchQuery)
      || track.artist.toLowerCase().includes(searchQuery);
    return matchesText && (!genre || track.genre === genre);
  });

  // filter() уже создал отдельный массив, поэтому sort() не меняет tracks.
  if (sortSelect.value === 'title') {
    items.sort((first, second) => first.title.localeCompare(second.title));
  } else if (sortSelect.value === 'duration') {
    items.sort((first, second) => first.duration - second.duration);
  }

  renderCatalog(items);
}

// ЛР10, задание 5. Отложенный поиск с помощью замыкания
function debounce(callback, delay) {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
}

// ЛР10, задания 1–2. Управление проигрывателем и плейлистом
function togglePlayback() {
  if (player.isPlaying) {
    player.pause();
  } else {
    player.play();
  }
}

function selectItem(item, source) {
  if (!item.isAvailable) {
    return;
  }
  if (item === player.currentItem && source === queueSource) {
    togglePlayback();
    return;
  }

  queueSource = source;
  player.setQueue(source === 'catalog' ? tracks : myPlaylist.items, item.id);
  player.play();
}

function updatePlaylist(id) {
  renderPlaylist(myPlaylist);
  if (queueSource === 'playlist') {
    player.setQueue(myPlaylist.items);
  }

  const button = catalogElement.querySelector(`[data-track-id="${id}"] .btn-playlist`);
  if (button) {
    const inPlaylist = myPlaylist.hasItem(id);
    button.dataset.action = inPlaylist ? 'remove' : 'add';
    button.textContent = inPlaylist ? 'Удалить из плейлиста' : 'Добавить в плейлист';
  }
}

// Начальное заполнение страницы
const myPlaylist = new Playlist(1, 'Мой плейлист');

myPlaylist.addItem(tracks[0]);   // Throne
myPlaylist.addItem(tracks[2]);   // Another Life
myPlaylist.addItem(podcasts[0]); // Подкаст про That's the Spirit
myPlaylist.addItem(tracks[6]);   // Just Pretend
myPlaylist.addItem(tracks[8]);   // Everything is fine
myPlaylist.addItem(podcasts[2]); // Подкаст про Cursed

let searchQuery = '';
let queueSource = 'playlist';
const player = new Player(renderPlayer);

for (const genre of new Set(tracks.map((track) => track.genre))) {
  genreSelect.add(new Option(genre, genre));
}

// ЛР10, задание 1. Один обработчик кликов для всего каталога
catalogElement.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) {
    return;
  }

  const id = Number(button.closest('[data-track-id]').dataset.trackId);
  const track = tracks.find((item) => item.id === id);
  if (!track) {
    return;
  }

  switch (button.dataset.action) {
    case 'play':
      selectItem(track, 'catalog');
      break;
    case 'add':
      if (myPlaylist.addItem(track)) {
        updatePlaylist(id);
      }
      break;
    case 'remove':
      if (myPlaylist.removeItem(id)) {
        updatePlaylist(id);
      }
      break;
  }
});

// ЛР10, задание 1. Действия в плейлисте
playlistElement.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) {
    return;
  }

  const id = Number(button.closest('[data-track-id]').dataset.trackId);
  if (button.dataset.action === 'play') {
    const item = myPlaylist.findItem(id);
    if (item) {
      selectItem(item, 'playlist');
    }
  } else if (myPlaylist.removeItem(id)) {
    updatePlaylist(id);
  }
});

// ЛР10, задания 2, 4–6. События управления, поиска и громкости
const updateSearch = debounce((value) => {
  searchQuery = value.trim().toLowerCase();
  filterCatalog();
}, 400);

searchInput.addEventListener('input', () => updateSearch(searchInput.value));
genreSelect.addEventListener('change', filterCatalog);
sortSelect.addEventListener('change', filterCatalog);
previousButton.addEventListener('click', () => player.previous());
togglePlayButton.addEventListener('click', togglePlayback);
nextButton.addEventListener('click', () => player.next());
playerVolumeInput.addEventListener('input', () => {
  player.volume = playerVolumeInput.valueAsNumber;
});

filterCatalog();
renderPlaylist(myPlaylist);
player.setQueue(myPlaylist.items);
