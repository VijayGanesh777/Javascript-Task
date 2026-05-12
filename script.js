// 1. Print Numbers
console.log("1. Print Numbers from 1 to 20");

for(let i = 1; i <= 20; i++) {
    console.log(i);
}


// 2. Odd Numbers
console.log("2. Odd Numbers from 1 to 50");

for(let i = 1; i <= 50; i++) {
    if(i % 2 !== 0) {
        console.log(i);
    }
}


// 3. Multiplication Table
console.log("3. Multiplication Table of 7");

for(let i = 1; i <= 10; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}


// 4. Reverse Counting
console.log("4. Reverse Counting from 20 to 1");

let count = 20;

while(count >= 1) {
    console.log(count);
    count--;
}


// 5. Sum of Numbers
console.log("5. Sum of Numbers from 1 to 100");

let sum = 0;

for(let i = 1; i <= 100; i++) {
    sum = sum + i;
}

console.log("Total Sum = " + sum);


// 6. Array Loop
console.log("6. Array Loop");

let fruits = ["apple", "banana", "orange", "grapes"];

for(let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}


// 7. Count Even Numbers
console.log("7. Count Even Numbers between 1 to 50");

let evenCount = 0;

for(let i = 1; i <= 50; i++) {
    if(i % 2 === 0) {
        evenCount++;
    }
}

console.log("Total Even Numbers = " + evenCount);


// 8. Star Pattern
console.log("8. Star Pattern");

for(let i = 1; i <= 5; i++) {
    let star = "";

    for(let j = 1; j <= i; j++) {
        star = star + "*";
    }

    console.log(star);
}


// 9. Simple Function
console.log("9. Simple Function");

function welcome() {
    console.log("Welcome to JavaScript");
}

welcome();


// 10. Function with Parameter
console.log("10. Function with Parameter");

function greet(name) {
    console.log("Hello " + name);
}

greet("Naveen");


// 11. Add Two Numbers
console.log("11. Add Two Numbers");

function add(a, b) {
    return a + b;
}

console.log(add(10, 20));


// 12. Salary Bonus
console.log("12. Salary Bonus");

function salaryBonus(salary, bonus) {
    return salary + bonus;
}

let totalSalary = salaryBonus(50000, 5000);

console.log("Total Salary = " + totalSalary);


// 13. Object Loop
console.log("13. Object Loop");

let student = {
    name : "Rahul",
    course : "JavaScript",
    marks : 95
};

for(let key in student) {
    console.log(key + " : " + student[key]);
}


// 14. Find Largest Number
console.log("14. Find Largest Number");

function largest(num1, num2) {
    if(num1 > num2) {
        return num1;
    } else {
        return num2;
    }
}

console.log(largest(10, 50));


// 15. Mini Employee Task
console.log("15. Mini Employee Task");

let employee = {
    name : "Arun",
    department : "IT",
    salary : 40000
};

function addEmployeeBonus(salary, bonus) {
    return salary + bonus;
}

let finalSalary = addEmployeeBonus(employee.salary, 5000);

console.log("Employee Name : " + employee.name);
console.log("Department : " + employee.department);
console.log("Salary : " + employee.salary);
console.log("Salary after bonus : " + finalSalary);