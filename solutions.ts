// 01: Solution to the problem: Filter Even Numbers from an Array
function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter((num) => num % 2 === 0);
}

const evenNumbers = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(evenNumbers);

// 02: Solution to the problem: Reverse a String
function reverseString(str: string): string {
  return str.split("").reverse().join("");
}

const reversed = reverseString("typescript");
console.log(reversed);

// 03: Solution to the problem: Check if a Value is a String or a Number
type StringOrNumber = string | number;

function checkType(input: StringOrNumber): string {
  if (typeof input === "string") {
    return "String";
  }
  return "Number";
}

console.log(checkType("Hello"));
console.log(checkType(42));

// 04: Solution to the problem: Get a Property Value from an Object using Generics
const getProperty = <T, K extends keyof T>(userInfo: T, key: K) => {
  return userInfo[key];
};

const user = {
  id: 1,
  name: "John Doe",
  age: 21,
};

console.log(getProperty(user, "name"));

// 05: Solution to the problem: Define an interface for a Book and a function to toggle its read status
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

type BookWithReadStatus = Book & {
  isRead: boolean;
};

const toggleReadStatus = (
  book: Book,
  isRead: boolean = true,
): BookWithReadStatus => {
  return {
    ...book,
    isRead,
  };
};

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

const updatedBook = toggleReadStatus(myBook);
console.log(updatedBook);

// 06: Solution to the problem: Create a class for a Person and a subclass for a Student that extends the Person class
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

const student = new Student("Alice", 20, "A");
console.log(student.getDetails());

// 07: Solution to the problem: Write a function that takes two arrays of numbers and returns an array of their intersection
function getIntersection(array1: number[], array2: number[]): number[] {
  return array1.filter((value) => array2.includes(value));
}

const intersection = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
console.log(intersection);
