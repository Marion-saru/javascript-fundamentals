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



console.log("Task 3: ")
// Task 3: Functions and scope
// Function that calculates the area of a shape

function calculateArea(shape, dimension1, dimension2){

    let calcArea =true;         //function scope

    if (shape === "rectangle"){
        return dimension1 *dimension2;
    }

    else if (shape === "circle"){
        return Math.PI * dimension1 *dimension1;
    }

    else if (shape ==="triangle"){
        return (dimension1 *dimension2) / 2;
    }

    else{
        return "invalid shape"
    }
}

// Call the function with different arguments and log the results.
console.log("Area of rectangle is: " + calculateArea("rectangle", 6, 4) + "cm²");
console.log("Area of circle is: " + calculateArea("circle", 8) + "cm²");
console.log("Area of triangle is: " + (calculateArea("triangle", 4,6)+ "cm²"));

//Demonstrate function scope by declaring a variable inside the function and attempting to access it outside.

//console.log(calcArea);            ReferenceError: calcArea is not defined... this error appears because calcArea cannot be accessed outside its scope
