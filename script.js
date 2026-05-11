// ==========================================
// Task 1 – Predict the Output
// ==========================================

console.log("===== Task 1 =====");

console.log("10" + 5);          
console.log(typeof ("10" + 5));

console.log(10 + true);         
console.log(typeof (10 + true));

console.log(false + null);      
console.log(typeof (false + null));

console.log("Hello" + undefined);
console.log(typeof ("Hello" + undefined));

console.log([1,2] + 5);         
console.log(typeof ([1,2] + 5));


// ==========================================
// Task 2 – Implicit Type Casting
// ==========================================

console.log("===== Task 2 =====");

// String + Number
let ex1 = "Age: " + 25;
console.log(ex1);
console.log(typeof ex1);

// Boolean + Number
let ex2 = true + 10;
console.log(ex2);
console.log(typeof ex2);

// Array + String
let ex3 = [1,2,3] + " Numbers";
console.log(ex3);
console.log(typeof ex3);

// Object + Number
let ex4 = {} + 5;
console.log(ex4);
console.log(typeof ex4);

// Null + Number
let ex5 = null + 20;
console.log(ex5);
console.log(typeof ex5);


// ==========================================
// Task 3 – Explicit Type Casting
// ==========================================

console.log("===== Task 3 =====");

console.log(Number("500"));     
console.log(Number(true));      
console.log(Number(false));     
console.log(Number(null));      
console.log(Number("abc"));     
console.log(Number([100]));     


// ==========================================
// Task 4 – Boolean Constructor
// ==========================================

console.log("===== Task 4 =====");

console.log(Boolean(""));           
console.log(Boolean("javascript")); 
console.log(Boolean(0));            
console.log(Boolean(1));            
console.log(Boolean(null));         
console.log(Boolean(undefined));    
console.log(Boolean([]));           
console.log(Boolean({}));           


// ==========================================
// Task 5 – Student Pass or Fail
// ==========================================

console.log("===== Task 5 =====");

let mark = 45;

if (mark > 35) {
  console.log("Pass");
} else {
  console.log("Fail");
}


// ==========================================
// Task 6 – Voting Eligibility
// ==========================================

console.log("===== Task 6 =====");

let age = 20;

if (age >= 18) {
  console.log("Eligible");
} else {
  console.log("Not Eligible");
}


// ==========================================
// Task 7 – Greatest Number
// ==========================================

console.log("===== Task 7 =====");

let a = 50;
let b = 80;
let c = 30;

if (a > b && a > c) {
  console.log(a + " is greatest");
} else if (b > a && b > c) {
  console.log(b + " is greatest");
} else {
  console.log(c + " is greatest");
}


// ==========================================
// Task 8 – Traffic Light System
// ==========================================

console.log("===== Task 8 =====");

let signal = "red";

switch(signal) {
  case "red":
    console.log("Stop");
    break;

  case "yellow":
    console.log("Ready");
    break;

  case "green":
    console.log("Go");
    break;

  default:
    console.log("Invalid Signal");
}


// ==========================================
// Task 9 – Login System
// ==========================================

console.log("===== Task 9 =====");

let username = "admin";
let password = "1234";

if (username === "admin") {

  if (password === "1234") {
    console.log("Login Success");
  } else {
    console.log("Invalid Password");
  }

} else {
  console.log("Invalid Username");
}


// ==========================================
// Task 10 – Session Finder
// ==========================================

console.log("===== Task 10 =====");

let hour = 14;

if (hour >= 1 && hour <= 12) {
  console.log("Morning");

} else if (hour >= 13 && hour <= 15) {
  console.log("Afternoon");

} else if (hour >= 16 && hour <= 19) {
  console.log("Evening");

} else if (hour >= 20 && hour <= 24) {
  console.log("Night");

} else {
  console.log("Invalid Hour");
}


// ==========================================
// Bonus Challenge 🔥
// ==========================================

console.log("===== Bonus Challenge =====");

console.log(true + true);       
console.log("5" - 2);           
console.log("5" + 2);           
console.log(null + 1);          
console.log(undefined + 1);     
console.log(Boolean(" "));      
console.log(Number(true));      