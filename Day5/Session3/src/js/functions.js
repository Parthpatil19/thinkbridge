/*-----------------Functions--------------*/

//Function Declaration -
function square(number) {
  return number * number;
}
console.log(square(10)); //100

//When you pass an object as a parameter -
const car = {
  colour: "Black",
  model: "BMW",
};
function vehicle(model) {
  model.colour = "Blue";
}
console.log(car.colour);
car.colour = "Blue";
console.log(car.colour);

//When you pass an array as a parameter -
const arr = [10, 20, 30, 40, 50];
console.log(arr[2]);
function arrfunc(thearr) {
  thearr[2] = 10;
}
arrfunc(arr);
console.log(arr[2]);

//Function declarations and expressions can be nested -
function addSquares(a, b) {
  function square(x) {
    return x * x;
  }
  return square(a) + square(a);
}
console.log(addSquares(2, 2));

// Nested function -
function multiplyAndSquare(x, y) {
  function square(n) {
    return n * n; // inner function
  }
  return square(x * y); // nested call
}
console.log(multiplyAndSquare(2, 3)); // 36

// Recursive functions -
function factorial(n) {
  if (n == 0) return 1;// base case
  return n * factorial(n - 1);// recursive call
}
console.log(factorial(5));// 120

// Function hoisting example
console.log(double(6));// 12
function double(n) {
    
  return n * 2;
}

// Immediately Invoked Function Expression (IIFE)
(function () {
  console.log("IIFE executed immediately!");
})();

// Function scopes and closures -

/* when we declare variable outside the curly braces of 
funtion , it called as global scope.
if we declare the variable inside the curly braces of function,
it is called as local scope 
*/
// closure -
function outer(msg) {
  return function inner() {
    return "Hello " + msg;// remembers outer variable
  };
}
const greet = outer("World");
console.log(greet());// Hello World

// Default parameter
function greetUser(name = "Guest") {
  return "Welcome " + name; //uses default if no value
}
console.log(greetUser()); //Welcome Guest

// Rest parameters
function sumAll(...nums) {
  return nums.reduce((acc, val) => acc + val, 0); //collects all arguments defined by user
}
console.log(sumAll(1, 2, 3, 4)); // 10

//Arrow function
const mysquare = (n) => n * n; //shorter function
console.log(mysquare(8));// 64


