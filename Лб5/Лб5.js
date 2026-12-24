//Зд 1
function debounce(callback, delay) {
  let timerId;

  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

function searchEvents(query) {
  console.log(`Выполняется поиск: ${query}`);
}

const debouncedSearch = debounce(searchEvents, 500);

const searchInput = document.querySelector('#search');
if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    debouncedSearch(event.target.value);
  });
}

//Зд 2
function once(callback) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      called = true;
      result = callback(...args);
    }
    return result;
  };
}

function submitForm() {
  console.log('Форма отправлена');
}

const submitOnce = once(submitForm);
submitOnce();
submitOnce();
submitOnce();

const initialize = once(() => {
  return 'Приложение инициализировано';
});

console.log(initialize());
console.log(initialize());

//Зд 3
const events = [
  {
    id: 1,
    title: 'JavaScript Meetup',
    category: 'education',
    isActive: true,
  },
  {
    id: 2,
    title: 'University Run',
    category: 'sport',
    isActive: false,
  },
  {
    id: 3,
    title: 'React Workshop',
    category: 'education',
    isActive: true,
  },
];

function filterBy(property) {
  return function (value) {
    return function (items) {
      return items.filter((item) => item[property] === value);
    };
  };
}

const filterByCategory = filterBy('category');
const filterEducationEvents = filterByCategory('education');
console.log(filterEducationEvents(events));

//Зд 4
function* createBatches(items, batchSize) {
  let index = 0;

  while (index < items.length) {
    yield items.slice(index, index + batchSize);
    index += batchSize;
  }
}

const users = ['Анна', 'Иван', 'Мария', 'Алексей', 'Ольга', 'Максим', 'Елена'];

const batches = createBatches(users, 3);
console.log(batches.next());
console.log(batches.next());
console.log(batches.next());
console.log(batches.next());

for (const batch of createBatches(users, 3)) {
  console.log('Обрабатывается порция:', batch);
}

//Зд 5
function createRegistrationHandler(eventId, callback) {
  return function (event) {
    callback(eventId, event);
  };
}

function registerForEvent(eventId, event) {
  console.log(`Регистрация на мероприятие ${eventId}`);
}

const handleFirstEvent = createRegistrationHandler(101, registerForEvent);
const handleSecondEvent = createRegistrationHandler(205, registerForEvent);

handleFirstEvent();
handleSecondEvent();

const button = document.querySelector('#register-button');
if (button) {
  button.addEventListener('click', createRegistrationHandler(101, registerForEvent));
}