/*-----------------JavaScript object basics--------------*/

// Object with properties + methods
const person = {
  name: ["Parth", "Patil"], // property: array
  age: 32,                // property: number
  bio() {                 // method
    console.log(`${this.name[0]} ${this.name[1]} is ${this.age} years old.`);
  },
  introduceSelf() {       // method
    console.log(`Hi! I'm ${this.name[0]}.`);
  },
};

person.bio(); // "Parth Smith is 32 years old."
person.introduceSelf(); // "Hi! I'm Parth."


/*----------------- Dot Notation -----------------*/
person.age; // 32
person.name[0]; // "Parth"


/*----------------- Object in Object -----------------*/
const mperson = {
  name: {
    first: "Rahul",
    last: "Raj",
  },
  age: 32,
};
console.log(person.name.first); // "Rahul"


/*----------------- Bracket Notation -----------------*/

person["age"]; // 32
person["name"]["first"]; // "Rahul"

const propertyName = "age";
console.log(person[propertyName]); // 32


/*----------------- Setting / Updating -----------------*/

person.age = 45; // update property
person["name"]["last"] = "Cratchit"; // update nested property

// Add new property + method
person.eyes = "Yash";
person.farewell = function () {
  console.log("Bye everybody!");
};
console.log(person.eyes); // "Yash"
person.farewell(); // "Bye everybody!"


// Dynamic property name
const myDataName = "height";
const myDataValue = "170m";
person[myDataName] = myDataValue;
console.log(person.height); // "170m"


/*----------------- "this" Keyword -----------------*/
const person1 = {
  name: "lucky",
  introduceSelf() {
    console.log(`Hi! I'm ${this.name}`); // "this" → current object
  },
};
const person2 = {
  name: "Deepti",
  introduceSelf() {
    console.log(`Hi! I'm ${this.name}`);
  },
};
person1.introduceSelf(); // Hi! I'm lucky
person2.introduceSelf(); // Hi! I'm Deepti


/*----------------- Constructor Functions -----------------*/
// Function factory
function createPerson(name) {
  return {
    name,
    introduceSelf() {
      console.log(`Hi! I'm ${this.name}.`);
    },
  };
}
const salva = createPerson("ajay");
salva.introduceSelf(); // Hi! I'm ajay

// Constructor (capitalized, use "new")
function Person(name) {
  this.name = name;
  this.introduceSelf = function () {
    console.log(`Hi! I'm ${this.name}.`);
  };
}
const Guest = new Person("Guest");
Guest.introduceSelf(); // Hi! I'm Guest


/*----------------- Built-in Objects -----------------*/
"Hello world".split(" "); // using String method
Math.max(5, 10); // using Math object

const myNotification = new Notification("Hello!"); // requires "new"
