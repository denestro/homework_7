class Product {
    #price;
  
    constructor(name, price) {
      this.name = name;
      this.#price = price;
    }
  
    get price() {
      return this.#price;
    }
  
    set price(value) {
      if (value >= 0) {
        this.#price = value;
      }
    }
  
    getInfo() {
      return `Товар: ${this.name}, Цена: ${this.price}$`;
    }
  }
  
  class Game extends Product {
    constructor(name, price, genre) {
      super(name, price);
      this.genre = genre;
    }
  
    getInfo() {
      return `Игра: ${this.name}, Жанр: ${this.genre}, Цена: ${this.price}$`;
    }
  }
  
  class Subscription extends Product {
    constructor(name, price, duration) {
      super(name, price);
      this.duration = duration;
    }
  
    getInfo() {
      return `Подписка: ${this.name}, Срок: ${this.duration} мес., Цена: ${this.price}$`;
    }
  }
  
  const item1 = new Game("Cyberpunk 2077", 30, "RPG");
  const item2 = new Game("FIFA 24", 40, "Sports");
  const item3 = new Subscription("Game Pass", 10, 1);
  
  item1.price = 35;
  item2.price = 45;
  item3.price = 12;
  
  console.log(item1.getInfo());
  console.log(item2.getInfo());
  console.log(item3.getInfo());