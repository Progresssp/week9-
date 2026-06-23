import formatCurrency from "./utils.js";

import {
  add,
  capitalize,
  APP_VERSION
} from "./utils.js";

//function square (n) {
//    return n * n;
//}
//console.log(square(5));

const square = n => n * n

console.log(square(9));

const greet = name => "Helo," + name + "!";

console.log(greet("progress"));

const multiply = (a,b) => a * b;

console.log(multiply(4,5));

const getFullName = (firstName, lastName) => firstName + " " + lastName;

console.log(getFullName("progress","ogboi"));

//Destructurind an object 4
const student = {
    name: "amaka",
    age: 22,
    course: "frontend development",
    city: "abuja"
};
const {name} = student;
const {course} = student;
console.log(course)

const score = [88, 73, 95, 60, 45];
const [firstScore, secondScore] = score;
console.log(firstScore, secondScore);

const frontend = ["HTML", "CSS", "JAVASCRIPT"]
const backend = ["Nodejs", "Express", "Mangod"]
const fullStack = [...frontend, ...backend];

console.log(fullStack);

//Template literals 
const namm = "fatima"
const age = 22

const info = `my name is ${namm}, i am ${age} years old`
console.log(info);

//array method 5
const products = [
    { name: "Laptop",  price: 450000, inStock: true  },
    { name: "Mouse",   price: 8000,   inStock: true  },
    { name: "Monitor", price: 120000, inStock: false },
    { name: "Keyboard",price: 15000,  inStock: true  },
  ];
const productNames = products.map(product => product.name);

console.log(productNames);

const inStockProducts = products.filter(
    product => product.inStock
  );
  
  console.log(inStockProducts);

  const availableProductNames = products
  .filter(product => product.inStock)
  .map(product => product.name.toUpperCase());

console.log(availableProductNames);

const role = "editor";
const cartItems = 0;

// Ternary Operator 6
const access =
  role === "admin"
    ? "Full Access"
    : role === "editor"
    ? "Edit Access"
    : role === "viewer"
    ? "Read Only"
    : "No Access";

console.log(access);

// Logical &&
console.log(cartItems && "View Cart");

// Fixed version
console.log(cartItems > 0 && "View Cart");

//7
console.log(add(5, 10));

console.log(capitalize("frontend"));

console.log(APP_VERSION);

console.log(formatCurrency(45000));




































































