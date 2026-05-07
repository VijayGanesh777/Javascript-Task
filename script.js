// Section 1: Variables

// 1
var a = 10;
a = 15;
console.log(a); // 15

// 2
// let b = 20;
// let b = 30;
// Error: Identifier 'b' has already been declared

// 3
const c = 50;
console.log(c); // 50

// 4
// const x = 10;
// x = 20;
// Error: Assignment to constant variable

// 5
var p = 5;
var p = 10;
console.log(p); // 10

// 6
let q = 25;
q = q + 10;
console.log(q); // 35

// 7
const r = 7;
console.log(r + 3); // 10

// 8
let aa = 10;


// Section 2: Console Methods

console.log("Normal Output");
console.warn("Warning Message");
console.error("Error Message");

// console.clear();


// Section 3: Data Types

let a1 = "hello";
console.log(typeof a1); // string

let b1 = 100;
console.log(typeof b1); // number

let c1 = false;
console.log(typeof c1); // boolean

let d1;
console.log(d1); // undefined

console.log(typeof null); // object

console.log(Number("25")); // 25


// Section 4: Arrays

let fruits = ["apple", "banana", "mango"];

let arr1 = ["a", "b", "c"];
console.log(arr1[1]); // b

let arr2 = ["x", "y", "z"];
console.log(arr2[arr2.length - 1]); // z

console.log(arr1[0]); // first element

let arr3 = ["apple", "banana"];
console.log(arr3.length); // 2

arr3.push("mango");
console.log(arr3);


// Section 5: Objects

let person = {
  name: "Naveen",
  age: 25
};

let obj1 = { name: "Naveen" };
console.log(obj1.name); // Naveen

let obj2 = {
  fruits: ["apple", "banana"]
};

console.log(obj2.fruits[1]); // banana

console.log(obj2.fruits[obj2.fruits.length - 1]);


// Section 6: Arithmetic Operators

console.log(5 + 3); // 8
console.log(10 % 3); // 1
console.log(2 ** 3); // 8
console.log(10 / 2); // 5


// Section 7: Increment / Decrement

let a2 = 5;
a2++;
console.log(a2); // 6

let b2 = 5;
let c2 = b2++;
console.log(b2, c2); // 6 5

let x2 = 5;
let y2 = ++x2;
console.log(x2, y2); // 6 6

let m = 3;
let n = m--;
console.log(m, n); // 2 3


// Section 8: Comparison & Logical

console.log(5 == "5"); // true
console.log(5 === "5"); // false
console.log(true && false || true); // true


// Section 9: Ternary

5 > 3 ? console.log("Yes") : console.log("No");