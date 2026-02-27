
class Student {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

// Creating an instance
const student1 = new Student("Pavani", 20);

// Printing values
console.log(student1.name);
console.log(student1.age);
