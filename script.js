// ==========================================
// 1. API Task - User Names Uppercase
// ==========================================

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(users => {

        // Convert usernames to uppercase using map()
        const upperCaseUsers = users.map(user => user.username.toUpperCase());

        console.log("Uppercase Usernames:");
        console.log(upperCaseUsers);

        document.getElementById("task1").innerText =
            JSON.stringify(upperCaseUsers, null, 2);
    });




// ==========================================
// 2. API Task - Expensive Products
// ==========================================

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        // Filter products price greater than 100
        const expensiveProducts = products.filter(product => product.price > 100);

        console.log("Expensive Products:");
        console.log(expensiveProducts);

        document.getElementById("task2").innerText =
            JSON.stringify(expensiveProducts, null, 2);
    });




// ==========================================
// 3. Date Concept Task - Digital Clock
// ==========================================

function updateClock() {

    const currentDate = new Date();

    const hours = currentDate.getHours();
    const minutes = currentDate.getMinutes();
    const seconds = currentDate.getSeconds();

    const time = `${hours} : ${minutes} : ${seconds}`;

    console.log(time);

    document.getElementById("clock").innerText = time;
}

// Update every second
setInterval(updateClock, 1000);

updateClock();




// ==========================================
// 4. String Concept Task - Username Checker
// ==========================================

let userName = "   Naveen Kumar   ";

// Remove spaces
let trimmedName = userName.trim();

// Convert to uppercase
let upperName = trimmedName.toUpperCase();

// Check includes
let hasKumar = upperName.includes("KUMAR");

const stringOutput = `
Original String : "${userName}"

Trimmed String : "${trimmedName}"

Uppercase String : "${upperName}"

Includes "KUMAR" : ${hasKumar}
`;

console.log(stringOutput);

document.getElementById("task4").innerText = stringOutput;




// ==========================================
// 5. Array Concept Task - Student Rank System
// ==========================================

let marks = [450, 300, 700, 200, 900];

// Sort high to low
let sortedMarks = marks.sort((a, b) => b - a);

// Top 3 marks
let topThree = sortedMarks.slice(0, 3);

const rankOutput = `
Sorted Marks (High to Low):
${sortedMarks}

Top 3 Marks:
${topThree}
`;

console.log(rankOutput);

document.getElementById("task5").innerText = rankOutput;