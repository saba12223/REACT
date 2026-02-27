
interface User {
  readonly id: number;
  name: string;
  age?: number;
}

const user: User = {
  id: 1,
  name: "John",
  age: 22
};

console.log(user.id);
console.log(user.name);
console.log(user.age);

// user.id = 2; // Error: readonly property

interface Calculator {
  add(a: number, b: number): number;
  multiply(a: number, b: number): number;
}

const calculator: Calculator = {
  add(a, b) {
    return a + b;
  },
  multiply(a, b) {
    return a * b;
  }
};

console.log("Addition:", calculator.add(5, 3));
console.log("Multiplication:", calculator.multiply(5, 3));
