// Постоянные идентификаторы связывают каталог с сохранёнными плейлистами.
const tracks = [
  new Track(
    24,
    "Delirium",
    212,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b6/e1/af/b6e1af69-c44d-387c-6c05-a7aebccaa470/mzaf_6360261426372652038.plus.aac.p.m4a",
    "Set To Hate",
    "Delirium - Single",
    "Deathcore",
    "img/album-1853046726.jpg"
  ),

  new Track(
    25,
    "Liquor & Love Lost",
    159,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d7/4d/7f/d74d7f06-c5f9-c212-d6db-8f42c1f5a21b/mzaf_16531550892214270714.plus.aac.p.m4a",
    "Bring Me The Horizon",
    "Count Your Blessings",
    "Deathcore",
    "img/album-1485061858.jpg"
  ),

  new Track(
    26,
    "Empire (Let Them Sing)",
    226,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/67/5b/cc/675bccce-38cd-daa1-7d53-6b62d0465943/mzaf_7006841233981632309.plus.aac.p.m4a",
    "Bring Me The Horizon",
    "Sempiternal (Deluxe)",
    "Metalcore",
    "img/album-609257426.jpg"
  ),

  new Track(
    27,
    "Blood Red",
    209,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/47/5b/fe/475bfe3a-b715-3e9d-290a-16b5f4e5b933/mzaf_5179717187471440.plus.aac.p.m4a",
    "LANDMVRKS",
    "The Darkest Place I've Ever Been",
    "Metalcore",
    "img/album-14.jpg"
  ),

  new Track(
    28,
    "ARTIFICIAL SUICIDE",
    195,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/c4/9b/afc49ba3-dc6c-9c60-6eb5-b493041cb956/mzaf_7846618488939798060.plus.aac.p.m4a",
    "Bad Omens",
    "THE DEATH OF PEACE OF MIND",
    "Metalcore",
    "img/album-3.jpg"
  ),

  new Track(
    29,
    "Dehumanized",
    268,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8c/b2/75/8cb27507-422c-73bd-7ee2-021c79f7f526/mzaf_7905325441296414454.plus.aac.p.m4a",
    "Bring Me The Horizon",
    "Count Your Blessings | Repented",
    "Deathcore",
    "img/album-1891811086.jpg"
  ),

  new Track(
    30,
    "Begin The Sacrifice",
    239,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8f/a4/64/8fa464d0-048e-d214-e337-7a5d885bf23a/mzaf_14109979690085799692.plus.aac.p.m4a",
    "Fit for a King",
    "Lonely God",
    "Metalcore",
    "img/album-1813279773.jpg"
  ),

  new Track(
    31,
    "HAPPY FEELS LIKE",
    170,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/da/c1/d1/dac1d1c0-c29b-58d8-228f-f6648f85fc88/mzaf_8118229841738805747.plus.aac.p.m4a",
    "Ninth Key, Ekoh & Lø Spirit",
    "HAPPY FEELS LIKE - Single",
    "Alternative Rock",
    "img/album-6782981272.jpg"
  ),

  new Track(
    32,
    "Popular Monster",
    221,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/04/2a/2d/042a2d3c-a24d-8f84-2713-b2cdfa6d3052/mzaf_9088453626254822566.plus.aac.p.m4a",
    "Falling In Reverse",
    "Popular Monster",
    "Alternative Metal",
    "img/album-1741617063.jpg"
  ),

  new Track(
    33,
    "Watch the World Burn",
    204,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/48/b3/4b/48b34b10-55e1-7aab-775c-1253c5ded44e/mzaf_2305196512552709686.plus.aac.p.m4a",
    "Falling In Reverse",
    "Popular Monster",
    "Alternative Metal",
    "img/album-1741617063.jpg"
  ),

  new Track(
    1,
    'Throne',
    192,
    'song/Bring Me The Horizon - 03. Throne###block_dwn.mp3',
    'Bring Me The Horizon',
    "That's the Spirit",
    'Alternative Rock',
    'img/album-0.jpg'
  ),

  new Track(
    7,
    'Just Pretend',
    205,
    'song/Bad Omens - Just Pretend.mp3',
    'Bad Omens',
    'The Death of Peace of Mind',
    'Metalcore',
    'img/album-3.jpg'
  ),

  new Track(
    5,
    'Animal I Have Become',
    231,
    'song/Three Days Grace - Animal I Have Become.mp3',
    'Three Days Grace',
    'One-X',
    'Post-grunge',
    'img/album-2.jpg'
  ),

  new Track(
    9,
    'Everything is fine',
    217,
    'song/Paleface Swiss - Everything Is Fine.mp3',
    'Paleface Swiss',
    'Cursed',
    'Metalcore',
    'img/album-13.jpg'
  ),

  new Track(
    3,
    'Another Life',
    205,
    'song/Motionless In White - Another Life.mp3',
    'Motionless In White',
    'Disguise',
    'Metalcore',
    'img/album-1.jpg'
  ),

  new Track(
    15,
    "Numb",
    188,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1f/9d/28/1f9d2810-2ac3-efbd-ef02-623691ff9cd2/mzaf_17560018091772095942.plus.aac.p.m4a",
    "LINKIN PARK",
    "Meteora (Deluxe Edition)",
    "Alternative Rock",
    "img/album-4.jpg"
  ),

  new Track(
    16,
    "The Summoning",
    396,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/41/8c/4c/418c4c89-6056-b5b4-caf8-d84bcda1e7e1/mzaf_398933378199833694.plus.aac.p.m4a",
    "Sleep Token",
    "Take Me Back To Eden",
    "Metalcore",
    "img/album-5.jpg"
  ),

  new Track(
    17,
    "Circle With Me",
    234,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/da/d6/6a/dad66ade-bf18-ea89-951f-38b832f54171/mzaf_5598020908631813527.plus.aac.p.m4a",
    "Spiritbox",
    "Eternal Blue",
    "Metalcore",
    "img/album-6.jpg"
  ),

  new Track(
    18,
    "Masterpiece",
    207,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/18/7f/c2/187fc202-bda2-d4d3-32e5-f36ebfd56505/mzaf_10331324320640154277.plus.aac.p.m4a",
    "Motionless In White",
    "Scoring The End Of The World",
    "Metalcore",
    "img/album-7.jpg"
  ),

  new Track(
    19,
    "Lost in a Wave",
    225,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/81/68/5d/81685d89-bbe8-93b3-3cbe-4bc47c283a1b/mzaf_17477085809611056276.plus.aac.p.m4a",
    "LANDMVRKS",
    "Lost in the Waves",
    "Metalcore",
    "img/album-8.jpg"
  ),

  new Track(
    2,
    'Drown',
    222,
    'song/Bring Me The Horizon - Drown (Re-Recorded).mp3',
    'Bring Me The Horizon',
    "That's the Spirit",
    'Alternative Rock',
    'img/album-0.jpg'
  ),

  new Track(
    8,
    'Like a Villain',
    211,
    'song/Bad Omens - Like A Villain.mp3',
    'Bad Omens',
    'The Death of Peace of Mind',
    'Metalcore',
    'img/album-3.jpg'
  ),

  new Track(
    6,
    'Pain',
    193,
    'song/Three Days Grace - Pain.mp3',
    'Three Days Grace',
    'One-X',
    'Post-grunge',
    'img/album-2.jpg'
  ),

  new Track(
    10,
    'Hatred',
    184,
    'song/Paleface Swiss - Hatred.mp3',
    'Paleface Swiss',
    'Cursed',
    'Metalcore',
    'img/album-13.jpg'
  ),

  new Track(
    4,
    'Brand New Numb',
    222,
    'song/Motionless In White - Brand New Numb.mp3',
    'Motionless In White',
    'Disguise',
    'Metalcore',
    'img/album-1.jpg'
  ),

  new Track(
    20,
    "The Diary of Jane",
    201,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6f/c3/b2/6fc3b27c-f132-85d8-2143-1e4969683a16/mzaf_18350645815723813596.plus.aac.p.m4a",
    "Breaking Benjamin",
    "Phobia",
    "Alternative Rock",
    "img/album-9.jpg"
  ),

  new Track(
    21,
    "In the End",
    216,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d9/33/34/d933341d-ba95-dc3b-11a3-34d6632dd62e/mzaf_10942671303595386057.plus.aac.p.m4a",
    "LINKIN PARK",
    "Hybrid Theory (Deluxe Edition)",
    "Alternative Rock",
    "img/album-10.jpg"
  ),

  new Track(
    22,
    "I Hate Everything About You",
    231,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/14/28/d7/1428d7f8-1d47-8893-36d0-4a9e6c5c65d1/mzaf_2563461681085439035.plus.aac.p.m4a",
    "Three Days Grace",
    "Three Days Grace (Expanded Edition)",
    "Post-grunge",
    "img/album-11.jpg"
  ),

  new Track(
    23,
    "Can You Feel My Heart",
    227,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1e/38/1d/1e381d53-2327-07f8-fe18-e1b103c91c06/mzaf_6212849159226458632.plus.aac.p.m4a",
    "Bring Me The Horizon",
    "2004 - 2013",
    "Metalcore",
    "img/album-12.jpg"
  ),

  new Track(
    11,
    "The Darkest Place I've Ever Been",
    207,
    "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/de/43/35/de433550-f730-4af4-0812-5e9cdd4d1ee0/mzaf_10396863737254238927.plus.aac.p.m4a",
    'LANDMVRKS',
    "The Darkest Place I've Ever Been",
    'Metalcore',
    'img/album-14.jpg'
  ),
];

for (const track of tracks) {
  track.isAvailable = Boolean(track.filePath);
}

const podcasts = [
  new PodcastEpisode(
    12,
    "That's the Spirit: как рождался новый звук",
    1820,
    null,
    'Анна Ковалёва',
    'Звук изнутри',
    12
  ),

  new PodcastEpisode(
    13,
    'Metalcore: от хардкора до больших арен',
    2400,
    null,
    'Дмитрий Соколов',
    'Тяжёлый разговор',
    7
  ),

  new PodcastEpisode(
    14,
    'Paleface Swiss: за кулисами альбома Cursed',
    1265,
    null,
    'Мария Лебедева',
    'Тяжёлый разговор',
    3
  ),
];

const previewLinks = {
  "11": "https://music.apple.com/us/album/the-darkest-place-ive-ever-been/1782314691?i=1782314694&uo=4",
  "15": "https://music.apple.com/us/album/numb/590423275?i=590423552&uo=4",
  "16": "https://music.apple.com/us/album/the-summoning/1669567703?i=1669568232&uo=4",
  "17": "https://music.apple.com/us/album/circle-with-me/1584622643?i=1584622655&uo=4",
  "18": "https://music.apple.com/us/album/masterpiece/1613625935?i=1613626163&uo=4",
  "19": "https://music.apple.com/us/album/lost-in-a-wave/1536139076?i=1536139078&uo=4",
  "20": "https://music.apple.com/us/album/the-diary-of-jane/1440871686?i=1440872262&uo=4",
  "21": "https://music.apple.com/us/album/in-the-end/590431776?i=590431785&uo=4",
  "22": "https://music.apple.com/us/album/i-hate-everything-about-you/269975469?i=269975544&uo=4",
  "23": "https://music.apple.com/us/album/can-you-feel-my-heart/1485070495?i=1485070702&uo=4",
  "24": "https://music.apple.com/us/album/delirium/1853046726?i=1853046727&uo=4",
  "25": "https://music.apple.com/us/album/liquor-love-lost/1485061858?i=1485061865&uo=4",
  "26": "https://music.apple.com/us/album/empire-let-them-sing/609257426?i=609257930&uo=4",
  "27": "https://music.apple.com/us/album/blood-red/1782314691?i=1782314703&uo=4",
  "28": "https://music.apple.com/us/album/artificial-suicide/1817382334?i=1817382557&uo=4",
  "29": "https://music.apple.com/us/album/dehumanized/1891811086?i=1891811440&uo=4",
  "30": "https://music.apple.com/us/album/begin-the-sacrifice/1813279773?i=1813279774&uo=4",
  "31": "https://music.apple.com/us/album/happy-feels-like/6782981272?i=6782981273&uo=4",
  "32": "https://music.apple.com/us/album/popular-monster/1741617063?i=1741617066&uo=4",
  "33": "https://music.apple.com/us/album/watch-the-world-burn/1741617063?i=1741617071&uo=4"
};
