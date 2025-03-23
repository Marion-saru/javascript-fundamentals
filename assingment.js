// Task 1: Variable manipulation
// Declaring, initializing variables and their logs

console.log("Task 1: ")
const studName = "Marion Maghanga";         //string
console.log("Student name: " + studName);

let studAge = 21;         //number
console.log("Student age: " + studAge);

const isKenyan = true;          //boolean
console.log("Is the student Kenyan? " + isKenyan);

let courses =["Introduction to Artificial Intelligence",  "Programming with Frameworks",  "Principles of Operating Systems","MobileProgramming(android)."];          //array
console.log("Courses enrolled: " + courses);


// Type conversions
// Converting a string into an array of characters 
let greeting = "Hello"

let greetingArray = greeting.split("");         //using split
console.log(greetingArray);

let greetingArray2 = [...greeting];         //using the spread operator
console.log(greetingArray2);

//Converting a number to string 
let ageString = studAge.toString();
console.log(ageString);
console.log(typeof  ageString);



// Task 2: Conditional statements and control flow
console.log("Task 2: ")
function checkAge(age) {
    if(isNaN(age) || age === "" || age === null){
        return"Invalid age input. Enter age again.";
    }
    switch(true) {
        case age < 18:
            return "You are a minor.";
            
        case age >= 18 && age < 65:
            return"You are an adult.";

        case age >= 65:
            return"You are a senior citizen.";
            
        default:
            return "Invalid input.";
    }
}

console.log(checkAge(16));
console.log(checkAge(36));
console.log(checkAge(70));