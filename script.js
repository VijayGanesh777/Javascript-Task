// ==========================================
// 5 Real-Time JavaScript Questions
// Topic : Array + Object + HOF + Spread
// ==========================================



// ==========================================
// 1. Student Attendance System
// ==========================================

let presentStudents = ["Vijay", "Arun", "Kiran"];
let absentStudents = ["Rahul", "Sneha"];

let allStudents = [...presentStudents, ...absentStudents];

allStudents.push("Naveen");

console.log("1. Student Attendance System");
console.log(allStudents);



// ==========================================
// 2. E-Commerce Cart
// ==========================================

let mobile = {
    brand: "Samsung",
    price: 25000
};

let charger = {
    type: "Fast Charger",
    warranty: "1 Year"
};

let cart = {
    ...mobile,
    ...charger,
    deliveryDate: "20-May-2026"
};

console.log("\n2. E-Commerce Cart");
console.log(cart);



// ==========================================
// 3. Food Delivery App
// ==========================================

function orderFood(...items) {

    console.log("\n3. Food Delivery App");

    console.log("Total items ordered:", items.length);

    console.log("First item:", items[0]);

    console.log("Last item:", items[items.length - 1]);
}

orderFood("Pizza", "Burger", "Pasta", "Sandwich");



// ==========================================
// 4. Employee Salary Filter
// ==========================================

let employees = [
    { name: "Arun", salary: 45000 },
    { name: "Vijay", salary: 60000 },
    { name: "Kiran", salary: 75000 },
    { name: "Rahul", salary: 30000 }
];

let highSalaryEmployees = employees.filter(employee => employee.salary > 50000);

console.log("\n4. Employee Salary Filter");
console.log(highSalaryEmployees);



// ==========================================
// 5. Online Game Score Board
// ==========================================

let scores = [100, 200, 150, 250, 300];

let totalScore = scores.reduce((total, score) => total + score, 0);

console.log("\n5. Online Game Score Board");
console.log("Total Score:", totalScore);