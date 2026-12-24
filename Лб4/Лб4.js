//Зд 1
const categories = new Set();

function addCategory(category){
  categories.add(category);
}

function removeCategory(category){ 
  categories.delete(category);
}

function hasCategory(category){
  return categories.has(category);
}

function getCategoriesCount(){ 
  return categories.size;
}

function getCategories() { 
  return [...categories].sort();
}

//Зд 2
const events = [
  {
    id: 1,
    title: 'Вечер настольных игр',
    category: 'Развлечения',
    participants: 24,
    isActive: true,
  },
  {
    id: 2,
    title: 'Frontend Meetup',
    category: 'Образование',
    participants: 40,
    isActive: true,
  },
  {
    id: 3,
    title: 'Осенний забег',
    category: 'Спорт',
    participants: 18,
    isActive: false,
  },
];

function findEventById(id) {
  return events.find((event) => event.id === id);
}

function getActiveEvents() {
  return events.filter((event) => event.isActive);
}

function getEventsByCategory(category) {
  return events.filter((event) => event.category === category);
}

function hasEventsWithoutParticipants() {
  return events.some((event) => event.participants === 0);
}

function sortEventsByParticipants() {
  return [...events].sort((a, b) => a.participants - b.participants);
}

function getEventTitles() {
  return events.map((event) => event.title);
}

function getTotalParticipants() {
  return events.reduce((sum, event) => sum + event.participants, 0);
}

//Зд 3
const registrations = new Map();
registrations.set(1, {
  title: 'Вечер настольных игр',
  participants: 2,
  price: 10,
});

function addRegistration(id, title, participants, price) {
if(registrations.has(id)) { 
  const registration = registrations.get(id);
  registration.participants += participants;
} else { 
  registrations.set(id, { title, participants, price })
}
}

function hasRegistration(id) {
  return registrations.has(id);
}

function removeRegistration(id) {
  registrations.delete(id);
}

function updateParticipants(id, participants) {
  const registration = registrations.get(id);
  if (registration) {
    registration.participants = participants;
  }
}

function updatePrice(id, price) {
  const registration = registrations.get(id);
  if (registration) {
    registration.price = price;
  }
}

function getRegistrationsCount() {
  return registrations.size;
}

function getTotalTickets() {
  let total = 0;
  for (const registration of registrations.values()) {
    total += registration.participants;
  }
  return total;
}

function getTotalCost() {
  let total = 0;
  for (const registration of registrations.values()) {
    total += registration.participants * registration.price;
  }
  return total;
}

//Зд 4
const statistics = {
  education: 12,
  sport: 8,
  entertainment: 15,
};

const statisticsCategories = Object.keys(statistics);
const statisticsValues = Object.values(statistics);
const statisticsEntries = Object.entries(statistics).map(
  ([category, count]) => `${category}: ${count}`
);
const totalEventsCount = statisticsValues.reduce((sum, value) => sum + value, 0);
const popularCategories = Object.fromEntries(
  Object.entries(statistics).filter(([, count]) => count > 10)
);

//Зд 5
const cache = new WeakMap();

function getEventStatistics(event) {
  if (cache.has(event)) {
    console.log('Результат получен из кеша');
    return cache.get(event);
  }

  console.log('Выполняется расчёт');
  const totalPlaces = 40;
  const availablePlaces = totalPlaces - event.participants;
  const occupancyPercent = Math.round((event.participants / totalPlaces) * 100);
  const result = { availablePlaces, occupancyPercent };

  cache.set(event, result);
  return result;
}

const testEvent = events[0];
getEventStatistics(testEvent);
getEventStatistics(testEvent);
getEventStatistics({ ...testEvent });




















console.log('--- Зд 1: категории ---');
addCategory('Спорт');
addCategory('Музыка');
addCategory('Спорт');           // дубликат — Set не добавит
console.log('Есть ли Спорт:', hasCategory('Спорт'));     // true
console.log('Есть ли Кино:', hasCategory('Кино'));       // false
console.log('Количество:', getCategoriesCount());         // 2
console.log('Список:', getCategories());                  // ['Музыка', 'Спорт']
removeCategory('Музыка');
console.log('После удаления:', getCategories());          // ['Спорт']

// ===== Зд 2 =====
console.log('--- Зд 2: события ---');
console.log('По id=2:', findEventById(2));
console.log('Активные:', getActiveEvents());
console.log('По категории Спорт:', getEventsByCategory('Спорт'));
console.log('Есть без участников:', hasEventsWithoutParticipants()); // false
console.log('Сорт по участникам:', sortEventsByParticipants());
console.log('Только названия:', getEventTitles());
console.log('Всего участников:', getTotalParticipants());  // 82

// ===== Зд 3 =====
console.log('--- Зд 3: регистрации ---');
addRegistration(1, 'Вечер настольных игр', 3, 10);  // id=1 уже есть → 2+3=5
console.log('Участники id=1:', registrations.get(1)); // participants: 5
addRegistration(2, 'Frontend Meetup', 5, 20);
console.log('Кол-во регистраций:', getRegistrationsCount()); // 2
updateParticipants(2, 10);
updatePrice(2, 25);
console.log('После апдейта id=2:', registrations.get(2));
console.log('Всего билетов:', getTotalTickets());   // 5 + 10 = 15
console.log('Общая стоимость:', getTotalCost());    // 5*10 + 10*25 = 300
console.log('Есть id=2:', hasRegistration(2));      // true
removeRegistration(2);
console.log('После удаления id=2:', getRegistrationsCount()); // 1

// ===== Зд 4 =====
console.log('--- Зд 4: статистика ---');
console.log('Ключи:', statisticsCategories);        // ['education','sport','entertainment']
console.log('Значения:', statisticsValues);         // [12, 8, 15]
console.log('Строки:', statisticsEntries);          // ['education: 12', ...]
console.log('Всего событий:', totalEventsCount);    // 35
console.log('Популярные (>10):', popularCategories); // { education: 12, entertainment: 15 }

// ===== Зд 5 =====
console.log('--- Зд 5: кеш ---');
// эти три вызова уже есть в файле — просто смотри, что они печатают:
// 1-й: "Выполняется расчёт"
// 2-й: "Результат получен из кеша"
// 3-й: "Выполняется расчёт" (новый объект!)