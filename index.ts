// ==========================================
// Задание 1: Класс Animal и его наследник Dog
// ==========================================

export class Animal {
  name: string;
  species: string;

  constructor(name: string, species: string) {
    this.name = name;
    this.species = species;
  }

  sound(): void {
    console.log("The animal makes a sound");
  }
}

export class Dog extends Animal {
  breed: string;

  constructor(name: string, species: string, breed: string) {
    super(name, species);
    this.breed = breed;
  }

  sound(): void {
    console.log("The dog barks");
  }
}

console.log("--- Задание 1 ---");
const genericAnimal = new Animal("Неизвестное существо", "Млекопитающее");
genericAnimal.sound();

const myDog = new Dog("Рекс", "Собака", "Немецкая овчарка");
console.log(`Имя: ${myDog.name}, Порода: ${myDog.breed}`);
myDog.sound();

// ==========================================
// Задание 2: Статическое свойство для учета всех книг
// ==========================================

export class Library {
  static totalBooks: number = 0;
  bookTitle: string;

  constructor(bookTitle: string) {
    this.bookTitle = bookTitle;
  }

  addBook(): void {
    Library.totalBooks++;
    console.log(`Книга "${this.bookTitle}" успешно добавлена в библиотеку.`);
  }
}

console.log("\n--- Задание 2 ---");
console.log("Начальное количество книг:", Library.totalBooks);

const book1 = new Library("Изучаем TypeScript");
book1.addBook();

const book2 = new Library("Чистый код");
book2.addBook();

const book3 = new Library("Паттерны проектирования");
book3.addBook();

console.log("Итоговое количество книг во всей библиотеке:", Library.totalBooks);

// ==========================================
// Задание 3: Переопределение конструктора в классе Vehicle
// ==========================================

export class Vehicle {
  make: string;
  model: string;

  constructor(make: string, model: string) {
    this.make = make;
    this.model = model;
  }
}

export class Motorcycle extends Vehicle {
  type: string;

  constructor(make: string, model: string, type: string) {
    super(make, model);
    this.type = type;
  }

  displayInfo(): void {
    console.log(`Мотоцикл: ${this.make} ${this.model}, Тип: ${this.type}`);
  }
}

console.log("\n--- Задание 3 ---");
const myBike = new Motorcycle("Yamaha", "R1", "Спортбайк");
myBike.displayInfo();
