//Зд 1
const coordinates = [53.902284, 27.561831, 215];
const [latitude, longitude, altitude = 0] = coordinates;
console.log(latitude, longitude, altitude);

const coordinatesWithoutAltitude = [53.902284, 27.561831];
const [lat2, lon2, alt2 = 0] = coordinatesWithoutAltitude;
console.log(lat2, lon2, alt2);

function showLocation(latitude, longitude, altitude = 0) {
  console.log(`Координаты: ${latitude}, ${longitude}. Высота: ${altitude} м.`);
}

showLocation(...coordinates);
showLocation(...coordinatesWithoutAltitude);

//Зд 2
const user = {
  id: 17,
  firstName: 'Анна',
  lastName: 'Ковалева',
  email: 'anna@example.com',
  role: 'student',
  isActive: true,
};

const {
  id: userId,
  firstName: name,
  lastName: surname,
  avatar = 'default-avatar.png',
  ...userDetails
} = user;

const admin = {
  ...user,
  role: 'admin',
  permissions: ['read', 'create', 'edit'],
};

console.log(userId, name, surname, avatar);
console.log(userDetails);
console.log(admin);
console.log(user);

//Зд 3
const event = {
  id: 101,
  title: 'Frontend Meetup',
  category: 'education',
  location: {
    building: {
      name: 'Главный корпус',
      address: {
        city: 'Минск',
        street: 'ул. Свердлова',
        buildingNumber: '13а',
      },
    },
    room: {
      number: '305',
      floor: 3,
    },
  },
  schedule: {
    date: '2026-10-15',
    time: {
      start: '18:00',
      end: '20:30',
    },
  },
  organizer: {
    profile: {
      firstName: 'Мария',
      lastName: 'Соколова',
      contacts: {
        email: 'maria@example.com',
        phone: '+375291234567',
      },
    },
  },
  participants: [
    {
      id: 1,
      name: 'Анна',
      status: 'confirmed',
    },
    {
      id: 2,
      name: 'Иван',
      status: 'waiting',
    },
    {
      id: 3,
      name: 'Ольга',
      status: 'confirmed',
    },
  ],
};

const {
  id: eventId,
  title,
  location: {
    building: {
      name: buildingName,
      address: { city, street, buildingNumber },
    },
    room: { number: roomNumber, floor },
  },
  schedule: {
    date,
    time: { start, end },
  },
  organizer: {
    profile: {
      firstName: organizerFirstName,
      lastName: organizerLastName,
      contacts: { email: organizerEmail },
    },
  },
  participants,
} = event;

const [year, month, day] = date.split('-');

const eventInfo = `${title} пройдёт ${day}.${month}.${year} с ${start} до ${end} по адресу: ${city}, ${street}, ${buildingNumber}, ${buildingName}, аудитория ${roomNumber}. Организатор: ${organizerFirstName} ${organizerLastName}.`;

console.log(eventInfo);

const confirmedNames = participants
  .filter(({ status }) => status === 'confirmed')
  .map(({ name }) => name);

console.log(confirmedNames);

//Зд 4
const profile = {
  id: 7,
  name: 'Ирина',
  settings: {
    theme: 'light',
    language: 'ru',
    notifications: {
      email: true,
      push: true,
      sms: false,
    },
  },
};

const updatedProfile = {
  ...profile,
  name: 'Ирина Петрова',
  settings: {
    ...profile.settings,
    theme: 'dark',
    notifications: {
      ...profile.settings.notifications,
      push: false,
    },
  },
};

console.log(updatedProfile);
console.log(profile);

//Зд 5
const events = [
  {
    id: 1,
    title: 'JavaScript Meetup',
    category: 'education',
    participants: 35,
  },
  {
    id: 2,
    title: 'University Run',
    category: 'sport',
    participants: 48,
  },
];

const newEvent = {
  id: 3,
  title: 'Design Workshop',
  category: 'education',
  participants: 20,
};

const eventsWithNewEvent = [...events, newEvent];

function updateEvent(events, eventId, changes) {
  return events.map((event) =>
    event.id === eventId ? { ...event, ...changes } : event
  );
}

const updatedEvents = updateEvent(eventsWithNewEvent, 2, {
  title: 'Autumn University Run',
  participants: 55,
});

console.log(eventsWithNewEvent);
console.log(updatedEvents);
console.log(eventsWithNewEvent[1]);

//Зд 6
function calculateAverage(...values) {
  if (
    values.length === 0 ||
    !values.every((value) => Number.isFinite(value))
  ) {
    return 'Некорректные данные';
  }

  const sum = values.reduce((total, value) => total + value, 0);
  return sum / values.length;
}

console.log(calculateAverage(8, 9, 10));
console.log(calculateAverage(5, 7, 8, 10));
console.log(calculateAverage());
console.log(calculateAverage(5, '7', 8));

const grades = [6, 7, 9, 10];
console.log(calculateAverage(...grades));

//Зд 7
const data = {
  project: {
    info: {
      name: 'Digital Space',
      version: '2.4.0',
      authors: [
        {
          id: 1,
          profile: {
            name: 'Анна',
            contacts: {
              email: 'anna@example.com',
              social: {
                telegram: '@anna_dev',
              },
            },
          },
        },
        {
          id: 2,
          profile: {
            name: 'Иван',
            contacts: {
              email: 'ivan@example.com',
              social: {
                telegram: '@ivan_dev',
              },
            },
          },
        },
      ],
    },
    settings: {
      interface: {
        language: 'ru',
        theme: {
          name: 'dark',
          colors: {
            primary: '#6c5ce7',
          },
        },
      },
      features: {
        registration: true,
        notifications: true,
        analytics: false,
      },
    },
    statistics: {
      users: {
        total: 1250,
        activity: {
          today: 145,
          week: 684,
          month: 1027,
        },
      },
    },
  },
};

const {
  project: {
    info: {
      name: projectName,
      version: projectVersion,
      authors: [firstAuthor, ...otherAuthors],
      authors: {
        0: {
          profile: {
            name: firstAuthorName,
            contacts: {
              email: firstAuthorEmail,
              social: { telegram: firstAuthorTelegram },
            },
          },
        },
      },
    },
    settings: {
      interface: {
        language: interfaceLanguage,
        theme: {
          name: themeName,
          colors: { primary: primaryColor, secondary: secondaryColor = '#ffffff' },
        },
      },
      features: { registration: registrationEnabled, notifications: notificationsEnabled },
    },
    statistics: {
      users: {
        total: totalUsers,
        activity: { today: activeToday, week: activeWeek, month: activeMonth },
      },
    },
  },
} = data;

console.log(projectName, projectVersion);
console.log(firstAuthor);
console.log(otherAuthors);
console.log(firstAuthorName, firstAuthorEmail, firstAuthorTelegram);
console.log(interfaceLanguage, themeName, primaryColor, secondaryColor);
console.log(registrationEnabled, notificationsEnabled);
console.log(totalUsers, activeToday, activeWeek, activeMonth);