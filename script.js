// ==========================================
// Task 1 — Basic Function
// ==========================================

function welcomeUser(name){
    console.log("Welcome " + name);
}

welcomeUser("Naveen");


// ==========================================
// Task 2 — Parameter + Return
// ==========================================

function squareNumber(num){
    return num * num;
}

console.log(squareNumber(5));


// ==========================================
// Task 3 — Object Function
// ==========================================

const employee = {
    name : "Rahul",
    salary : 50000
};

function employeeBonus(bonus){

    console.log(employee.name);

    console.log(employee.salary + bonus);
}

employeeBonus(5000);


// ==========================================
// Task 4 — Scope Checking
// ==========================================

function checkScope(){

    if(true){

        var a = 10;
        let b = 20;
        const c = 30;

        console.log(a);
        console.log(b);
        console.log(c);
    }

    // var works inside function
    console.log(a);

    // let and const give error outside block

    // console.log(b);
    // console.log(c);
}

checkScope();


// ==========================================
// Task 5 — Arrow Function
// ==========================================

const add = (a,b) => {
    console.log(a + b);
};

add(5,3);


// ==========================================
// Task 6 — Callback Function
// ==========================================

function multiply(a,b){
    return a * b;
}

function calculator(callback,num1,num2){

    console.log(callback(num1,num2));
}

calculator(multiply,5,2);


// ==========================================
// Task 7 — Generator Function
// ==========================================

function* offers(){

    yield "50% OFF";

    yield "Free Delivery";

    yield "Cashback";
}

const data = offers();

console.log(data.next().value);

console.log(data.next().value);

console.log(data.next().value);


// ==========================================
// Task 8 — Default Parameter
// ==========================================

function student(name,course = "JavaScript"){

    console.log(name);

    console.log(course);
}

student("Rahul");

student("Navi","React");


// ==========================================
// Task 9 — Currying
// ==========================================

function multi(a){

    return function(b){

        return function(c){

            return a * b * c;
        };
    };
}

console.log(multi(2)(3)(4));


// ==========================================
// Task 10 — Spread Operator
// ==========================================

const arr1 = [1,2,3];

const arr2 = [4,5,6];

const mergedArray = [...arr1, ...arr2];

console.log(mergedArray);


// ==========================================
// Task 11 — Object Spread
// ==========================================

const obj1 = {
    name : "Navi"
};

const obj2 = {
    role : "Developer"
};

const mergedObject = {
    ...obj1,
    ...obj2
};

console.log(mergedObject);


// ==========================================
// Task 12 — Rest Operator
// ==========================================

function numbers(...num){

    console.log(num);

    let sum = 0;

    for(let value of num){

        sum += value;
    }

    console.log(sum);
}

numbers(1,2,3,4);


// ==========================================
// Mini Challenge 🔥
// Student Management System
// ==========================================

let students = [];


// Add Student
function addStudent(name,marks){

    const student = {
        name,
        marks
    };

    students = [...students, student];
}


// Print Students
function printStudents(){

    console.log("Student List");

    students.forEach((student,index) => {

        console.log(index + 1, student.name, student.marks);
    });
}


// Callback Function
function calculateMarks(callback){

    students.forEach(student => {

        callback(student);
    });
}


// Bonus Marks
function bonusMarks(student){

    student.marks += 5;
}


// Rest Operator
function totalMarks(...marks){

    let total = 0;

    for(let mark of marks){

        total += mark;
    }

    return total;
}


// Add Students
addStudent("Rahul",80);

addStudent("Navi",75);

addStudent("Kumar",90);


// Print Students
printStudents();


// Add Bonus Marks
calculateMarks(bonusMarks);

console.log("After Bonus");

printStudents();


// Total Marks
console.log("Total Marks");

console.log(totalMarks(80,75,90));