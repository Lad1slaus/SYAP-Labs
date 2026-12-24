  //зд 1
function Product(id, title, price, category) {
  this.id = id;
  this.title = title;
  this.price = price;
  this.category = category;
  this.isAvailable = true;

  this.getInfo = function () {
    return this.id + ') ' + this.title + ', ' + this.category + ', ' + this.price + ' BYN, доступен: ' + this.isAvailable;
  };

  this.changePrice = function (newPrice) {
    if (typeof newPrice === 'number' && newPrice > 0) {
      this.price = newPrice;
    }
  };

  this.applyDiscount = function (percent) {
    if (typeof percent === 'number' && percent >= 0 && percent <= 100) {
      this.price = this.price - this.price * percent / 100;
    }
  };

  this.disable = function () {
    this.isAvailable = false;
  };

  this.enable = function () {
    this.isAvailable = true;
  };
}

console.log(' Task 1 ');
const laptop = new Product(1, 'Ноутбук', 2000, 'Электроника');
const mouse = new Product(2, 'Мышь', 50, 'Аксессуары');
console.log(laptop.getInfo());
console.log(mouse.getInfo());
laptop.applyDiscount(10);
console.log('Скидка 10%:', laptop.price);
console.log('Цена мыши не изменилась:', mouse.price);
laptop.changePrice(-100);
console.log('Неверная цена:', laptop.price);
laptop.applyDiscount(150);
console.log('Неверная скидка:', laptop.price);
laptop.changePrice(1500);
console.log('Новая цена:', laptop.price);
laptop.disable();
console.log('disable:', laptop.isAvailable);
laptop.enable();
console.log('enable:', laptop.isAvailable);

//зд 2
function ShoppingCart(customerName) {
  this.customerName = customerName;
  this.currency = 'BYN';
  this.items = [];
  this.discount = 0;

  this.addItem = function (product, quantity) {
    if (!product.isAvailable || !Number.isInteger(quantity) || quantity <= 0) {
      return;
    }

    const item = this.items.find(function (i) {
      return i.id === product.id;
    });

    if (item) {
      item.quantity += quantity;
    } else {
        this.items.push({id: product.id, title: product.title, price: product.price, quantity: quantity })
    }
  };

  this.removeItem = function (productId) {
    this.items = this.items.filter(function (i) {
      return i.id !== productId;
    });
  };

  this.changeQuantity = function (productId, quantity) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      return;
    }

    const item = this.items.find(function (i) {
      return i.id === productId;
    });

    if (item) {
      item.quantity = quantity;
    }
  };

  this.setDiscount = function (percent) {
    if (typeof percent === 'number' && percent >= 0 && percent <= 100) {
      this.discount = percent;
    }
  };

  this.getTotalBeforeDiscount = function () {
    return this.items.reduce(function (sum, i) {
      return sum + i.price * i.quantity;
    }, 0);
  };

  this.getTotal = function () {
    const total = this.getTotalBeforeDiscount();
    return total - total * this.discount / 100;
  };

  this.getSummary = function () {
    return this.items.map(function (i) {
      return i.title + ': ' + i.quantity + ' шт. x ' + i.price;
    });
  };
}

console.log(' Task 2 ');
const book = new Product(10, 'Книга', 30, 'Книги');
const pen = new Product(11, 'Ручка', 2, 'Канцелярия');
const broken = new Product(12, 'Сломанный', 100, 'Разное');
broken.disable();

const cart1 = new ShoppingCart('Анна');
const cart2 = new ShoppingCart('Иван');

cart1.addItem(book, 2);
cart1.addItem(pen, 5);
cart1.addItem(book, 1);
cart1.addItem(broken, 1);
cart1.addItem(pen, 0);
cart1.addItem(pen, 1.5);
console.log(cart1.getSummary());
console.log('Без скидки:', cart1.getTotalBeforeDiscount());
cart1.setDiscount(20);
console.log('Со скидкой:', cart1.getTotal());
cart1.setDiscount(101);
console.log('Скидка после неверного значения:', cart1.discount);
cart1.changeQuantity(11, 10);
console.log('После changeQuantity:', cart1.getTotalBeforeDiscount());
cart1.removeItem(10);
console.log('После removeItem:', cart1.getSummary());
console.log('Корзина 2 пустая:', cart2.items.length, cart2.discount);
console.log('Исходный товар не изменён:', book);

//зд 3
function DeliveryTariff(title, basePrice, pricePerKilogram, maxWeight) {
  this.title = title;
  this.basePrice = basePrice;
  this.pricePerKilogram = pricePerKilogram;
  this.maxWeight = maxWeight;

  this.canDeliver = function (weight) {
    return typeof weight === 'number' && weight > 0 && weight <= this.maxWeight;
  };

  this.calculate = function (weight) {
    if (!this.canDeliver(weight)) {
      return null;
    }
    return this.basePrice + this.pricePerKilogram * weight;
  };

  this.getInfo = function (weight) {
    const price = this.calculate(weight);
    if (price === null) {
      return this.title + ': доставка недоступна';
    }
    return this.title + ': ' + weight + ' кг, стоимость ' + price + ' BYN';
  };
}

console.log('Task 3');
const standard = new DeliveryTariff('Стандарт', 5, 2, 30);
const express = new DeliveryTariff('Экспресс', 15, 4, 10);
console.log(standard.canDeliver(10));
console.log(standard.canDeliver(31));
console.log(standard.canDeliver(-5));
console.log(standard.calculate(10));
console.log(express.calculate(10));
console.log(express.calculate(11));
console.log(standard.calculate('abc'));
console.log(standard.getInfo(10));
console.log(express.getInfo(20));

//зд 4
const interfaceSettings = {
  _theme: 'light',
  _fontSize: 16,
  _language: 'ru',

  get theme() {
    return this._theme;
  },
  set theme(value) {
    if (value === 'light' || value === 'dark') {
      this._theme = value;
    }
  },

  get fontSize() {
    return this._fontSize;
  },
  set fontSize(value) {
    if (Number.isInteger(value) && value >= 12 && value <= 32) {
      this._fontSize = value;
    }
  },

  get language() {
    return this._language;
  },
  set language(value) {
    if (value === 'ru' || value === 'en') {
      this._language = value;
    }
  },

  get cssClasses() {
    return 'theme-' + this._theme + ' font-' + this._fontSize + ' lang-' + this._language;
  },

  get summary() {
    return 'Тема: ' + this._theme + ', шрифт: ' + this._fontSize + ', язык: ' + this._language;
  },

  reset() {
    this.theme = 'light';
    this.fontSize = 16;
    this.language = 'ru';
  },
};

console.log('Task 4');
console.log(interfaceSettings.summary);
console.log(interfaceSettings.cssClasses);
interfaceSettings.theme = 'dark';
interfaceSettings.fontSize = 20;
interfaceSettings.language = 'en';
console.log(interfaceSettings.summary);
interfaceSettings.theme = 'pink';
interfaceSettings.fontSize = 100;
interfaceSettings.language = 'xx';
console.log(interfaceSettings.summary);
interfaceSettings.reset();
console.log(interfaceSettings.summary);

//зд 5
const player = {
  tracks: [
    { id: 1, title: 'Pray for plaugeus', artist: 'Bring me the horizon' },
    { id: 2, title: 'Shugar Honey Ice & Tea', artist: 'Bring me the horizon' },
    { id: 3, title: 'Intro', artist: 'The xx' },
  ],
  _currentTrackIndex: 0,
  _volume: 50,
  isPlaying: false,

  get currentTrack() {
    return this.tracks[this._currentTrackIndex];
  },

  get volume() {
    return this._volume;
  },
  set volume(value) {
    if (Number.isInteger(value) && value >= 0 && value <= 100) {
      this._volume = value;
    }
  },

  get status() {
    const state = this.isPlaying ? 'Играет' : 'Пауза';
    return state + ': ' + this.currentTrack.title + ' - ' + this.currentTrack.artist + ', громкость ' + this._volume;
  },

  play() {
    this.isPlaying = true;
  },

  pause() {
    this.isPlaying = false;
  },

  next() {
    if (this._currentTrackIndex === this.tracks.length - 1) {
      this._currentTrackIndex = 0;
    } else {
      this._currentTrackIndex++;
    }
  },

  previous() {
    if (this._currentTrackIndex === 0) {
      this._currentTrackIndex = this.tracks.length - 1;
    } else {
      this._currentTrackIndex--;
    }
  },
};

console.log('Task 5 ');
console.log(player.currentTrack);
console.log(player.status);
player.play();
console.log(player.status);
player.next();
console.log(player.currentTrack.title);
player.next();
console.log(player.currentTrack.title);
player.next();
console.log(player.currentTrack.title);
player.previous();
console.log(player.currentTrack.title);
player.volume = 80;
console.log(player.volume);
player.volume = 150;
player.volume = -1;
player.volume = 10.5;
console.log(player.volume);
player.pause();
console.log(player.status);
console.log('Треков:', player.tracks.length);