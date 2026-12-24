// Задание 1
function mergeEventIds(firstSchedule, secondSchedule) {
    return firstSchedule
    .contact((secondSchedule))
    .reduce((result, group) => result.concat(group), []);
}

// Задание 2
function sumParticipants(data) {
  return data.reduce((sum, item) => {
    if (Array.isArray(item)) {
      return sum + sumParticipants(item);
    }
    return sum + item;
  }, 0);
}

// Задание 3
function groupAvailableEvents(events) {
  return events
    .filter((event) => event.participants < event.capacity)
    .reduce((result, event) => {
      if ( !result[event.category]) { 
        result[event.category] = [];
        return result[event.category].push[event.category];
      }
      
      return result;
      }, {});
}

// Задание 4
function analyzeEventTitle(title) {
  const words = title.trim().split(' ').filter((word) =>
     word !== '');

  let longestWord = words[0];
  let totalLength = 0;

  for (const word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
    totalLength += word.length;
  }

  return {
    wordCount: words.length,
    longestWord: longestWord,
    averageLength: totalLength / words.length,
  };
}

// Задание 5
function mergeSettings(...settings) {
  return Object.assign({}, ...settings);
}

// Задание 6
function createStorageBar(used, limit, length) {
  if (used < 0 || limit <= 0 || used > limit || !Number.isInteger(length) || length <= 0) {
    return 'Некорректные данные';
  }

  const filled = Math.round((used / limit) * length);
  return '#'.repeat(filled) + '-'.repeat(length - filled);
}

function createStorageReport(storages, length) {
  return storages.map((storage) => {
    const bar = createStorageBar(storage.used, storage.limit, length);

    if (bar === 'Некорректные данные') {
      return `${storage.user}: ${bar}`;
    }

    const percent = Math.round((storage.used / storage.limit) * 100);
    return `${storage.user}: ${bar} ${percent}%`;
  });
}

console.log('Задание 1:', mergeEventIds([[1, 2], [3]], [[4, 5]]));

console.log('Задание 2:', sumParticipants([1, [2, 3], [4, [5, 6]]]));

console.log('Задание 3:', groupAvailableEvents([
  { category: 'концерт', participants: 5, capacity: 10 },
  { category: 'лекция', participants: 20, capacity: 20 },
  { category: 'концерт', participants: 3, capacity: 8 }
]));

console.log('Задание 4:', analyzeEventTitle('  Съезд   программистов  '));

console.log('Задание 5:', mergeSettings({ a: 1, b: 1 }, { b: 2 }, { c: 3 }));

console.log('Задание 6a:', createStorageBar(3, 10, 10));

console.log('Задание 6b:', createStorageReport([
  { user: 'Аня', used: 5, limit: 10 },
  { user: 'Боб', used: 0, limit: 0 }
], 10));