const symbols = {
  play: 'M6 4L20 12L6 20Z',
  pause: 'M6 4H10V20H6ZM14 4H18V20H14Z',
  next: 'M4 5L16 12L4 19ZM18 5V19',
  previous: 'M20 5L8 12L20 19ZM6 5V19',
  heart: 'M12 21L3.7 12.6C-2 6.3 6 0 12 6.5C18 0 26 6.3 20.3 12.6Z',
  plus: 'M5 12H19M12 5V19',
  check: 'M4 12L10 18L20 6',
  back: 'M15 5L8 12L15 19',
  forward: 'M9 5L16 12L9 19',
  search: 'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',
  volume: 'M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19'
};

for (const [name, path] of Object.entries(symbols)) {
  const fill = ['play', 'pause', 'next', 'previous'].includes(name) ? 'black' : 'none';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${path}" fill="${fill}" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  document.documentElement.style.setProperty('--' + name, 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")');
}

const spotlight = document.querySelector('.spotlight');
const featured = [24, 29, 25, 26, 27, 28, 30, 31, 9, 32, 33, 3, 7, 5, 1]
  .map(id => tracks.find(track => track.id === id)).filter(Boolean);
let slide = 0;
const featurePlay = document.querySelector('#feature-play');
const currentCover = document.querySelector('#current-cover');
const seek = document.querySelector('#seek');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const wave = document.querySelector('#wave');
wave.setAttribute('aria-hidden', 'true');
for (const height of [8, 21, 32, 15, 9]) {
  const bar = document.createElement('i');
  bar.style.setProperty('--height', height + 'px');
  wave.append(bar);
}
let displayedTrackId;

function updateSpotlight() {
  spotlight.hidden = !featured.length || favoritesOnlyInput.checked || !!searchQuery || !!genreSelect.value;
  if (spotlight.hidden) return;

  const track = featured[slide];
  document.querySelector('#feature-title').textContent = track.title;
  document.querySelector('#feature-artist').textContent = track.artist;
  document.querySelector('#feature-art').src = track.cover;
  spotlight.style.setProperty('--art', 'url("' + track.cover + '")');
  updateFeatureButton();
}

function updateFeatureButton() {
  const playing = player.isPlaying && player.currentItem === featured[slide] && queueSource === 'catalog';
  const label = previewLinks[featured[slide]?.id] ? 'Превью' : 'Слушать';
  featurePlay.textContent = playing ? 'Пауза' : label;
  featurePlay.classList.toggle('playing', playing);
  spotlight.classList.toggle('playing', playing);
}

function changeSlide(step) {
  slide = (slide + step + featured.length) % featured.length;
  updateSpotlight();
  if (reducedMotion.matches) return;
  for (const element of spotlight.querySelectorAll('.sleeve, #feature-title, #feature-artist')) {
    element.animate([
      { opacity: 0, translate: 24 * step + 'px 0' },
      { opacity: 1, translate: '0 0' }
    ], { duration: 320, easing: 'ease-out' });
  }
}

document.querySelector('#back').onclick = () => changeSlide(-1);
document.querySelector('#forward').onclick = () => changeSlide(1);
featurePlay.onclick = () => selectItem(featured[slide], 'catalog');
seek.oninput = () => player.seek(seek.valueAsNumber / 1000);

function decorateCard(card, track) {
  const cover = document.createElement('div');
  cover.className = 'art';
  card.prepend(cover);
  cover.append(card.querySelector('.card-cover'), card.querySelector('.btn-play'));
  const time = document.createElement('span');
  time.textContent = track.formattedDuration;
  cover.append(time);
  card.title = track.album + ' · ' + track.genre;
  card.classList.toggle('playing', player.isPlaying && player.currentItem === track && queueSource === 'catalog');
  if (previewLinks[track.id]) {
    const link = document.createElement('a');
    link.href = previewLinks[track.id];
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Превью ↗';
    link.title = 'Открыть в Apple Music';
    card.querySelector('.card-actions').append(link);
  }
}

function decorateRow(row, item) {
  const image = document.createElement('img');
  image.src = item.cover || (item.id === 12 ? 'img/album-0.jpg' : 'img/album-13.jpg');
  image.alt = '';
  row.querySelector('.playlist-number').replaceWith(image);
}

function animatePlaylistAdd(button, id) {
  if (reducedMotion.matches) return;
  const target = playlistElement.querySelector(`[data-track-id="${id}"] img`);
  const cover = button.closest('.card').querySelector('img');
  if (!target || !cover) return;

  const end = target.getBoundingClientRect();
  const footerTop = document.querySelector('.player').getBoundingClientRect().top;
  if (end.top < 0 || end.bottom > footerTop) {
    button.animate({ scale: [1, 1.45, 1] }, { duration: 350 });
    return;
  }

  const start = cover.getBoundingClientRect();
  const thumbnail = cover.cloneNode();
  thumbnail.className = 'flying-cover';
  thumbnail.alt = '';
  thumbnail.style.left = end.left + 'px';
  thumbnail.style.top = end.top + 'px';
  document.body.append(thumbnail);
  const dx = start.left + start.width / 2 - end.left - end.width / 2;
  const dy = start.top + start.height / 2 - end.top - end.height / 2;
  const flight = thumbnail.animate([
    { transform: `translate(${dx}px, ${dy}px) scale(2)`, opacity: 0.7 },
    { transform: `translate(${dx * .48}px, ${dy * .48 - 48}px) rotate(10deg) scale(1.5)` },
    { transform: 'none', opacity: 1 }
  ], { duration: 510, easing: 'cubic-bezier(.4,0,.22,1)' });
  flight.onfinish = flight.oncancel = () => thumbnail.remove();
}

function updatePlayerDesign(item, playing) {
  const cover = item?.cover || document.querySelector('#playlist [data-track-id="' + item?.id + '"] img')?.getAttribute('src');
  currentCover.hidden = !cover;
  if (cover && currentCover.getAttribute('src') !== cover) currentCover.src = cover;
  document.querySelector('.player').classList.toggle('playing', playing);
  wave.classList.toggle('playing', playing);
  if (item && item.id !== displayedTrackId && !reducedMotion.matches) {
    currentCover.animate([
      { opacity: 0, transform: 'rotate(-10deg) scale(.72)' },
      { opacity: 1, transform: 'rotate(3deg) scale(1.04)' },
      { transform: 'none' }
    ], { duration: 380, easing: 'ease-out' });
    for (const label of [playerTitleElement, playerArtistElement]) {
      label.animate({ opacity: [0, 1], translate: ['0 7px', '0 0'] }, { duration: 280 });
    }
  }
  displayedTrackId = item?.id;
  seek.disabled = !item?.filePath;
  seek.value = player.duration ? player.position / player.duration * 1000 : 0;
  seek.style.setProperty('--position', seek.valueAsNumber / 10 + '%');
  for (const row of playlistElement.children) {
    row.classList.toggle('current', queueSource === 'playlist' && Number(row.dataset.trackId) === item?.id);
  }
  updateFeatureButton();
  for (const card of catalogElement.children) {
    card.classList.toggle('playing', playing && queueSource === 'catalog' && Number(card.dataset.trackId) === item?.id);
  }
}
