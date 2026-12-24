// Элементы страницы
const catalogElement = document.querySelector('#catalog');
const catalogCountElement = document.querySelector('#catalog-count');

const playlistElement = document.querySelector('#playlist');
const playlistStatsElement = document.querySelector('#playlist-stats');

const playerTitleElement = document.querySelector('.player-title');
const playerArtistElement = document.querySelector('.player-artist');
const playerVolumeInput = document.querySelector('.player-volume input');

// Данные каталога и плейлиста
const tracks = [
  new Track(
    'Throne',
    191,
    'audio/throne.mp3',
    'Bring Me The Horizon',
    "That's the Spirit",
    'Alternative Rock',
    'img/throne.jpg'
  ),

  new Track(
    'Drown',
    222,
    'audio/drown.mp3',
    'Bring Me The Horizon',
    "That's the Spirit",
    'Alternative Rock'
  ),

  new Track(
    'Another Life',
    205,
    'audio/another-life.mp3',
    'Motionless In White',
    'Disguise',
    'Metalcore',
    'img/another-life.jpg'
  ),

  new Track(
    'Brand New Numb',
    222,
    'audio/brand-new-numb.mp3',
    'Motionless In White',
    'Disguise',
    'Metalcore'
  ),

  new Track(
    'Animal I Have Become',
    231,
    'audio/animal-i-have-become.mp3',
    'Three Days Grace',
    'One-X',
    'Post-grunge'
  ),

  new Track(
    'Pain',
    203,
    'audio/pain.mp3',
    'Three Days Grace',
    'One-X',
    'Post-grunge'
  ),

  new Track(
    'Just Pretend',
    204,
    'audio/just-pretend.mp3',
    'Bad Omens',
    'The Death of Peace of Mind',
    'Metalcore',
    'img/just-pretend.jpg'
  ),

  new Track(
    'Like a Villain',
    210,
    'audio/like-a-villain.mp3',
    'Bad Omens',
    'The Death of Peace of Mind',
    'Metalcore'
  ),

  new Track(
    'Everything is fine',
    255,
    'audio/Everything-is-fine.mp3',
    'Paleface Swiss',
    'Cursed',
    'Metalcore',
    'img/love-burns.jpg'
  ),

  new Track(
    'Hatred',
    183,
    'audio/hatred.mp3',
    'Paleface Swiss',
    'Cursed',
    'Metalcore'
  ),

  new Track(
    "The Darkest Place I've Ever Been",
    207,
    'audio/the-darkest-place-ive-ever-been.mp3',
    'LANDMVRKS',
    "The Darkest Place I've Ever Been",
    'Metalcore'
  ),
];

const podcasts = [
  new PodcastEpisode(
    "That's the Spirit: как рождался новый звук",
    1820,
    'audio/pod-spirit-12.mp3',
    'Анна Ковалёва',
    'Звук изнутри',
    12
  ),

  new PodcastEpisode(
    'Metalcore: от хардкора до больших арен',
    2400,
    'audio/pod-metalcore-07.mp3',
    'Дмитрий Соколов',
    'Тяжёлый разговор',
    7
  ),

  new PodcastEpisode(
    'Paleface Swiss: за кулисами альбома Cursed',
    1265,
    'audio/pod-cursed-03.mp3',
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

function createButton(className, text) {
  const button = createTextElement('button', className, text);
  button.type = 'button';

  return button;
}

//задание 5 — обложка отсутствует или не загрузилась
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

//задание 2 — карточка композиции
function createTrackCard(track) {
  const card = createElement('article', 'card');
  card.dataset.trackId = track.id;

  //задание 5 — альбом не указан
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
  actions.append(
    createButton('btn-play', 'Воспроизвести'),
    createButton('btn-add', 'Добавить в плейлист')
  );

  card.append(createTrackCover(track), body, actions);

  return card;
}

//задание 3 — вывод каталога
function renderCatalog(items) {
  catalogElement.replaceChildren();
  catalogCountElement.textContent = items.length;

  //задание 5 — каталог пуст
  if (items.length === 0) {
    catalogElement.append(createTextElement('p', 'empty', 'Каталог пуст'));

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

//задание 4 — вывод плейлиста
function createPlaylistRow(item, number) {
  const row = createElement('li', 'playlist-item');
  row.dataset.trackId = item.id;

  const info = createElement('div', 'playlist-info');
  info.append(
    createTextElement('div', 'playlist-title', item.title),
    createTextElement('div', 'playlist-artist', item.artist ?? item.author)
  );

  const removeButton = createButton('btn-remove', '✕');
  removeButton.title = 'Удалить из плейлиста';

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

  //задание 5 — плейлист пуст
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

function renderPlayer(player) {
  const item = player.currentItem;

  if (!item) {
    playerTitleElement.textContent = 'Ничего не воспроизводится';
    playerArtistElement.textContent = 'Плейлист пуст';

    return;
  }

  playerTitleElement.textContent = item.title;
  playerArtistElement.textContent = item.artist ?? item.author;
  playerVolumeInput.value = player.volume;
}

// Начальное заполнение страницы
const myPlaylist = new Playlist(1, 'Мой плейлист');

myPlaylist.addItem(tracks[0]);   // Throne
myPlaylist.addItem(tracks[2]);   // Another Life
myPlaylist.addItem(podcasts[0]); // Подкаст про That's the Spirit
myPlaylist.addItem(tracks[6]);   // Just Pretend
myPlaylist.addItem(tracks[8]);   // Everything is fine
myPlaylist.addItem(podcasts[2]); // Подкаст про Cursed

const player = new Player();
player.loadPlaylist(myPlaylist);

renderCatalog(tracks);
renderPlaylist(myPlaylist);
renderPlayer(player);
