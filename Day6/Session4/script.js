// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

// Highlight 
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active-link');
        }
    });
});

/* -------------- JavaScript Examples -------- */

// Variables 
document.getElementById('variablesDemo').innerHTML =


 `
<code>
let name = "Alice";<br>
const age = 25;<br>
console.log(name, age);
</code>`;

// Functions 
document.getElementById('functionsDemo').innerHTML = ```js
<code>
function greet(name) {<br>
  return "Hello " + name;<br>
}<br>
console.log(greet("Alice"));
</code>`;

// Events 
document.getElementById('clickBtn').addEventListener('click', () => alert('Button gets Clicked!'));

// DOM Manipulation 
document.getElementById('changeTextBtn').addEventListener('click', () => {
    document.getElementById('demoText').textContent = 'Updated Text';
});

// Loops 
document.getElementById('loopsDemo').innerHTML = `
<code>
for(let i=1; i<=3; i++) {<br>
  console.log("Loop " + i);<br>
}
</code>`;

// Conditionals 
document.getElementById('conditionalsDemo').innerHTML = `
<code>
let x = 10;<br>
if(x > 5) {<br>
  console.log("x is greater than 5");<br>
} else {<br>
  console.log("x is 5 or less");<br>
}
</code>`;

// Arrays & Objects 
document.getElementById('arraysObjectsDemo').innerHTML = `
<code>
let fruits = ["Apple", "Banana", "Cherry"];<br>
console.log(fruits[1]); // Banana<br>
let person = {name: "Alice", age: 25};<br>
console.log(person.name); // Alice
</code>`;

// Debugging 
document.getElementById('debuggingDemo').innerHTML = `
<code>
let x = 5;<br>
console.log("Value of x:", x);
</code>`;

// Form 
const myForm = document.getElementById('myForm');
const formOutput = document.getElementById('formOutput');


