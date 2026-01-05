// Q1 ALERT
alert("WELCOME! RESPECTED USER THIS IS MY OFFICIAL WEBSITE")

//Q2 variable for strings
var store_name = "Musa Furniture"
console.log(store_name)

// Q3 variable for numbers
var originalNum = 500000;
var newNum = 500000 + 0;
console.log(newNum)
var originalNum = 200000;
var newNum = 450000 + 0;
console.log(newNum)

// Q4 Variable names legal & illegal

//  Legal variable names
var userName = "AYAN";
var age = 16;
var _score = 100;
var $balance = 500.75;
var city_name = "Pakistan";

//  Illegal variable names
// var 2ndUser = "ayan";        //  Cannot start with a number
// let user-name = "qureshi";      //  Hyphens are not allowed (interpreted as subtraction)
// let let = "100";        //  'let' is a reserved keyword
// let first name = "muhammad";    //  Spaces are not allowed in variable names
// let @email = "ayan@gmail.com"; // '@' is not a valid character in identifiers


// Q5 Math expressions:Familiar operators

//Addition
alert(50 + 20);
var Num = 50 + 20
console.log(Num)
//Subtraction
alert(100 - 45)
var Num = 100 - 45
console.log(Num)
//Multiplication
alert(50 * 10)
var Num = 50 * 10
console.log(Num)
//Division
alert(500 % 4)
var Num = 500 % 4
console.log(Num)

// Q6 Math Expressions: Unfamiliar Operators
//A Modulus (%) Operator

var num = prompt("enter a number");
if (num % 2 == 0) {
    alert("Even number: " + num)
} else {
    alert("odd number: " + num);
}
console.log(num)

//B Pre/Post Increment & Decrement Operators

var num = 100;
console.log(++num) // 101
console.log(num++) // 101

var num = 10;
console.log(--num) // 9
console.log(num--) // 9

// Q7 Concatenating Text Strings

var firstname = "Ayan"
var lastname = "Qureshi"
var fullname = firstname + lastname
alert(fullname)
console.log(fullname)

// Q8 Prompts

var name = prompt(" please choose your favourite  color")
console.log(name)

// Q9 if Statements

var num = parseInt(prompt("type number greater then 10"))
console.log(num === 10)
if (num >= 10) {
    console.log(num)
}

// Q10 Comparison Operators

// Using ==
console.log(5 == "5");
// true
// Explanation: The double equals (==) operator checks for equality after type conversion.
// Here, JavaScript converts the string "5" to a number 5 before comparing,
// so the result is true.

// Using ===
console.log(5 === "5");
// false
// Explanation: The triple equals (===) operator checks for both value and type equality.
// 5 is a number, while "5" is a string, so their types differ, resulting in false.


//  Q11 if...else and else if Statements

// A1=80-100
// A=70-79
// B=60-69
// C=50-59
// Fail Less Than 50 

var percentage = prompt("enter your Percentage")
if (percentage >= 80) {
    alert("Congratulation's! your grade is A1")
}
else if (percentage >= 70) {
    alert("Congrats! You by-mistake take A grade")
}
else if (percentage >= 60) {
    alert("B grade")
}
else if (percentage >= 50) {
    alert("C grade")
}
else {
    alert("Sorry! He is no more")
}
console.log(percentage)