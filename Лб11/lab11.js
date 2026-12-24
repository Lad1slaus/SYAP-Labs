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

  seek(fraction) {
    if (Number.isFinite(this.#audio.duration)) {
      this.#audio.currentTime = fraction * this.#audio.duration;
      this.#onChange();
    }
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
      this.#audio.src = path.startsWith('https://') ? path : path.split('/').map(encodeURIComponent).join('/');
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
const favoritesOnlyInput = document.querySelector('#favorites-only');

const playlistElement = document.querySelector('#playlist');
const playlistStatsElement = document.querySelector('#playlist-stats');
const playlistSelect = document.querySelector('#active-playlist');
const playlistAccess = document.querySelector('#playlist-access');
const playlistDescription = document.querySelector('#playlist-description');
const playlistError = document.querySelector('#playlist-error');
const storageError = document.querySelector('#storage-error');
const createForm = document.querySelector('#create-form');
const createError = document.querySelector('#create-error');
const renameForm = document.querySelector('#rename-form');
const renameError = document.querySelector('#rename-error');
const renameButton = document.querySelector('#rename-playlist');
const cancelRenameButton = document.querySelector('#cancel-rename');
const deleteButton = document.querySelector('#delete-playlist');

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

const catalog = new Map([...tracks, ...podcasts].map((item) => [item.id, item]));
// ЛР11, задание 2. 
const playlists = new Map();
// ЛР11, задание 3. 
const favoriteTrackIds = new Set();
const storageKey = 'soundwave.lab11';

let activePlaylistId;
let nextPlaylistId = 1;
let searchQuery = '';
let queueSource = 'playlist';
const player = new Player(renderPlayer);

// ЛР11, задание 2. 
function createPlaylist(title, description, access) {
  while (playlists.has(nextPlaylistId)) {
    nextPlaylistId++;
  }

  const playlist = new Playlist(nextPlaylistId++, title, description, access);
  playlists.set(playlist.id, playlist);
  return playlist;
}

// ЛР11, задание 4. Сохранение плейлистов, избранного, выбранного плейлиста, громкости и сортировки в localStorage.
function saveState() {
  const state = {
    playlists: [...playlists.values()],
    favoriteTrackIds: [...favoriteTrackIds],
    activePlaylistId,
    volume: player.volume,
    sort: sortSelect.value
  };

  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    storageError.textContent = '';
  } catch {
    storageError.textContent = 'Не удалось сохранить данные в хранилище браузера.';
  }
}

// ЛР11, задания 5 и 6.
function restoreState() {
  let state;
  try {
    state = JSON.parse(localStorage.getItem(storageKey));
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      storageError.textContent = 'Хранилище браузера недоступно.';
    }
    return null;
  }

  if (!state || typeof state !== 'object' || Array.isArray(state)) {
    return null;
  }

  if (Array.isArray(state.playlists)) {
    for (const data of state.playlists) {
      const playlist = Playlist.fromJSON(data, catalog);
      if (playlist && !playlists.has(playlist.id)) {
        playlists.set(playlist.id, playlist);
      }
    }
  }

  if (Array.isArray(state.favoriteTrackIds)) {
    for (const id of state.favoriteTrackIds) {
      if (catalog.get(id) instanceof Track) {
        favoriteTrackIds.add(id);
      }
    }
  }

  return state;
}

// ЛР11, задание 6.
function validateTitle(title, errorElement, currentId) {
  let message = '';
  if (!Playlist.isValidTitle(title)) {
    message = 'Введите название от 2 до 40 символов.';
  } else {
    const name = title.toLowerCase();
    const exists = [...playlists.values()].some((playlist) =>
      playlist.id !== currentId && playlist.title.toLowerCase() === name);

    if (exists) {
      message = 'Плейлист с таким названием уже существует.';
    }
  }

  errorElement.textContent = message;
  return message === '';
}

function showRenameForm(show) {
  renameForm.hidden = !show;
  renameButton.setAttribute('aria-expanded', String(show));
  renameError.textContent = '';
  if (show) {
    const input = renameForm.elements.namedItem('title');
    input.value = playlists.get(activePlaylistId).title;
    input.select();
    input.focus();
  }
}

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
  const inPlaylist = playlists.get(activePlaylistId).hasItem(track.id);
  const playLabel = track.isAvailable ? catalogPlayLabel(track.id) : 'Нет аудиофайла';
  const playButton = createButton('btn-play', playLabel, 'play');
  playButton.disabled = !track.isAvailable;
  const favoriteButton = createButton('btn-favorite', '', 'favorite');
  updateFavoriteButton(favoriteButton, track.id);
  actions.append(
    playButton,
    createButton('btn-playlist', inPlaylist ? 'Удалить из плейлиста' : 'Добавить в плейлист',
      inPlaylist ? 'remove' : 'add'),
    favoriteButton
  );

  card.append(createTrackCover(track), body, actions);

  decorateCard(card, track);
  return card;
}

// ЛР11, задание 3. Состояние кнопки избранного в карточке песни.
function updateFavoriteButton(button, id) {
  const isFavorite = favoriteTrackIds.has(id);
  button.textContent = isFavorite ? 'Убрать из избранного' : 'Добавить в избранное';
  button.classList.toggle('is-favorite', isFavorite);
}

// ЛР9. вывод каталога
function renderCatalog(items) {
  catalogElement.replaceChildren();
  catalogCountElement.textContent = items.length;

  // ЛР9. каталог пуст
  updateSpotlight();
  if (items.length === 0) {
    const message = favoritesOnlyInput.checked && favoriteTrackIds.size === 0
      ? 'В избранном пока нет композиций'
      : 'Композиции не найдены';
    catalogElement.append(createTextElement('p', 'empty', message));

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

  decorateRow(row, item);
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

// ЛР11, задание 2. 
function renderActivePlaylist() {
  const playlist = playlists.get(activePlaylistId);
  playlistSelect.replaceChildren();
  for (const entry of playlists.values()) {
    playlistSelect.add(new Option(entry.title, entry.id));
  }
  playlistSelect.value = activePlaylistId;
  playlistAccess.textContent = playlist.access === 'public' ? 'Публичный' : 'Личный';
  playlistDescription.textContent = playlist.description;
  playlistDescription.hidden = playlist.description === '';
  playlistError.textContent = '';

  renderPlaylist(playlist);
  if (queueSource === 'playlist') {
    player.setQueue(playlist.items);
  }
  filterCatalog();
}

// ЛР10, задания 1–3 и 6. 
function catalogPlayLabel(id) {
  const isCurrent = queueSource === 'catalog' && id === player.currentItem?.id;
  return isCurrent && player.isPlaying ? 'Пауза' : 'Воспроизвести';
}

function renderPlayer() {
  const item = player.currentItem;
  updatePlayerDesign(item, player.isPlaying);
  const mode = item && !item.filePath ? ' (имитация)' : '';
  const isPreview = Boolean(previewLinks[item?.id]);
  const status = isPreview && player.status.includes('не удалось')
    ? 'Превью недоступно. Проверьте интернет.'
    : `${isPreview ? 'Превью' : 'Статус'}: ${player.status}${mode}`;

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
    // ЛР11, задание 3. Фильтр «Только избранное».
    const matchesFavorites = !favoritesOnlyInput.checked || favoriteTrackIds.has(track.id);
    return matchesText && matchesFavorites && (!genre || track.genre === genre);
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
  const queue = source === 'catalog' ? tracks : playlists.get(activePlaylistId).items;
  player.setQueue(queue, item.id);
  player.play();
}

// ЛР11, задания 2 и 4. 
function updatePlaylist(id) {
  const playlist = playlists.get(activePlaylistId);
  playlistError.textContent = '';
  renderPlaylist(playlist);
  if (queueSource === 'playlist') {
    player.setQueue(playlist.items);
  }

  const button = catalogElement.querySelector(`[data-track-id="${id}"] .btn-playlist`);
  if (button) {
    const inPlaylist = playlist.hasItem(id);
    button.dataset.action = inPlaylist ? 'remove' : 'add';
    button.textContent = inPlaylist ? 'Удалить из плейлиста' : 'Добавить в плейлист';
  }

  saveState();
}

// ЛР11, задание 1. 
createForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(createForm);
  const title = fields.get('title').trim();
  const description = fields.get('description').trim();
  const access = fields.get('access');

  if (!validateTitle(title, createError)) {
    return;
  }
  if (access !== 'private' && access !== 'public') {
    createError.textContent = 'Выберите тип доступа.';
    return;
  }

  activePlaylistId = createPlaylist(title, description, access).id;
  createForm.reset();
  showRenameForm(false);
  renderActivePlaylist();
  saveState();
});

// ЛР11, задание 2. 
playlistSelect.addEventListener('change', () => {
  activePlaylistId = Number(playlistSelect.value);
  showRenameForm(false);
  renderActivePlaylist();
  saveState();
});

renameButton.addEventListener('click', () => showRenameForm(renameForm.hidden));
cancelRenameButton.addEventListener('click', () => {
  showRenameForm(false);
  renameButton.focus();
});

// ЛР11, задания 2 и 6. 
renameForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = new FormData(renameForm).get('title').trim();
  if (!validateTitle(title, renameError, activePlaylistId)) {
    return;
  }

  playlists.get(activePlaylistId).title = title;
  showRenameForm(false);
  renameButton.focus();
  renderActivePlaylist();
  saveState();
});

// ЛР11, задание 2.
deleteButton.addEventListener('click', () => {
  playlists.delete(activePlaylistId);
  if (playlists.size === 0) {
    createPlaylist('Мой плейлист');
  }
  activePlaylistId = playlists.keys().next().value;
  showRenameForm(false);
  renderActivePlaylist();
  saveState();
});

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

  const playlist = playlists.get(activePlaylistId);
  switch (button.dataset.action) {
    case 'play':
      selectItem(track, 'catalog');
      break;
    // ЛР11, задания 2 и 6.
    case 'add':
      if (playlist.addItem(track)) {
        updatePlaylist(id);
        animatePlaylistAdd(button, id);
      } else {
        playlistError.textContent = 'Эта композиция уже есть в активном плейлисте.';
      }
      break;
    // ЛР11, задание 2. 
    case 'remove':
      if (playlist.removeItem(id)) {
        updatePlaylist(id);
      }
      break;
    // ЛР11, задания 3 и 4.
    case 'favorite':
      if (!favoriteTrackIds.delete(id)) {
        favoriteTrackIds.add(id);
      }
      if (favoritesOnlyInput.checked) {
        filterCatalog();
        favoritesOnlyInput.focus();
      } else {
        updateFavoriteButton(button, id);
      }
      saveState();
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
  const playlist = playlists.get(activePlaylistId);
  if (button.dataset.action === 'play') {
    const item = playlist.findItem(id);
    if (item) {
      selectItem(item, 'playlist');
    }
  // ЛР11, задание 2.
  } else if (playlist.removeItem(id)) {
    updatePlaylist(id);
  }
});

// ЛР10, задания 2, 4–6.
const updateSearch = debounce((value) => {
  searchQuery = value.trim().toLowerCase();
  filterCatalog();
}, 400);

searchInput.addEventListener('input', () => updateSearch(searchInput.value));
genreSelect.addEventListener('change', filterCatalog);
favoritesOnlyInput.addEventListener('change', filterCatalog);
// ЛР11, задание 4.
sortSelect.addEventListener('change', () => {
  filterCatalog();
  saveState();
});
previousButton.addEventListener('click', () => player.previous());
togglePlayButton.addEventListener('click', togglePlayback);
nextButton.addEventListener('click', () => player.next());
// ЛР11, задание 4. Сохранение при изменении громкости.
playerVolumeInput.addEventListener('input', () => {
  player.volume = playerVolumeInput.valueAsNumber;
  saveState();
});

// ЛР11, задания 5 и 6. 
const saved = restoreState();
if (playlists.size === 0) {
  const playlist = createPlaylist('Мой плейлист');
  if (!saved) {
    for (const id of [1, 3, 12, 7, 9, 14]) {
      const item = catalog.get(id);
      if (item) {
        playlist.addItem(item);
      }
    }
  }
}

activePlaylistId = playlists.has(saved?.activePlaylistId)
  ? saved.activePlaylistId
  : playlists.keys().next().value;

for (const genre of new Set(tracks.map((track) => track.genre))) {
  genreSelect.add(new Option(genre, genre));
}
if (saved?.sort === 'title' || saved?.sort === 'duration') {
  sortSelect.value = saved.sort;
}
player.volume = saved?.volume ?? player.volume;
renderActivePlaylist();



