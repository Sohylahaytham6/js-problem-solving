// example 1
// var userName = prompt('what is your name?');
// var age = window.prompt("How old are you?");
// var birthYear=2026-age;
// console.log("hello " + userName +" you are "+age +" years old and your birthYear is " +birthYear)

//  example 2
// var egp = +(prompt("Enter amount in EGP:"));
// var usdRate = 47.22;
// var eurRate = 54.35;
// var gbpRate = 61.95;
// var usd = egp / usdRate;
// var eur = egp / eurRate;
// var gbp = egp / gbpRate;
// console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");

// example 3
// var num = +(prompt("Enter the number:"));
// if(num %2 ==0){
//     console.log(num +" is an even number");
// }
// else{
//     console.log(num +" is an odd number");
// }   

 // example 4
// var hour = 14;
// if(hour<=11){
//     console.log("Good morning!");
// }
// else if(hour<=17){
//     console.log("Good afternoon!");
// }
// else{
//     console.log("Good evening!");
// }

//  example 5
// var score1 = +(prompt("Enter score 1:"));
// var score2 = +(prompt("Enter score 2:"));
// var score3 = +(prompt("Enter score 3:"));
// var average = (score1 + score2 + score3) / 3;
// var grade;
// if (average >= 50) {
//     grade = "Pass";
// } else {
//     grade = "Fail";
// }
// console.log("Average: " + average.toFixed(2) + ", Status: " + grade);

//  example 6
// var num1 = +(prompt("Enter first number:"));
// var num2 = +(prompt("Enter second number:"));
// var operator = prompt("Enter operator (+, -, *, /):");
// var result;
// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         break;
//     case "-":
//         result = num1 - num2;
//         break;
//     case "*":
//         result = num1 * num2;
//         break;
//     case "/":
//         result = num1 / num2;
//         break;
//     default:
//         result = "Invalid operator";
// }
// console.log(num1 + " " + operator + " " + num2 + " = " + result);

// // example 7
// var num = +(prompt("Enter a number:"));
// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }

// // example 8
// for (var i = 1; i <= 10; i++) {
//     if (i % 2 == 0) {
//         console.log(i);
//     }
// }

// // example 9
// var result = 1;
// for (var i = 1; i <= 5; i++) {
//     result = result * i;
// }
// console.log(result);

// // example 10
// var n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);

// // example 11
// var num1 = +(prompt("Enter first number:"));
// var num2 = +(prompt("Enter second number:"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

// // example 12
// var age = +(prompt("Enter your age:"));
// var hasTicket = Boolean(prompt("Do you have a ticket? (yes/no)")=== "yes");
// if (age >= 18 || hasTicket) {
//     console.log("true");
// } else {
//     console.log(" false");
// }

// // example 13
// var a = +(prompt("Enter first number:"));
// var b = +(prompt("Enter second number:"));
// var c = +(prompt("Enter third number:"));
// if (a >= b) {
//     if (a >= c) {
//         console.log("Largest number is: " + a);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// } else {
//     if (b >= c) {
//         console.log("Largest number is: " + b);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// }

// // example 14
// var hours = +(prompt("Enter hours worked:"));
// var rate = +(prompt("Enter hourly rate:"));
// var regular;
// var overtime;
// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }
// var total = regular + overtime;
// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);

// // example 15
// var weight =+(prompt("Enter weight (kg):"));
// var height =+(prompt("Enter height (m):"));
// var bmi = weight / (height * height);
// var category;
// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi < 25) {
//     category = "Normal weight";
// } else if (bmi < 30) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }
// console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// // example 16
// var weight = +(prompt("Enter weight (kg):"));
// var height = +(prompt("Enter height (m):"));
// var bmi = weight / (height * height);
// var category;
// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi < 25) {
//     category = "Normal weight";
// } else if (bmi < 30) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }
// console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// // example 17
// var currentBalance = 500;
// var operation = Number(prompt("Choose operation (1:Balance, 2:Withdraw, 3:Deposit):"));
// var amount = 0;
// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;
//     case 2:
//         amount = +(prompt("Enter amount:"));
//         currentBalance = currentBalance - amount;
//         console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//         break;
//     case 3:
//         amount = +(prompt("Enter amount:"));
//         currentBalance = currentBalance + amount;
//         console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//         break;
//     default:
//         console.log("Invalid operation");
// }

// // example 18
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 == 0) {
//         console.log("Fizz");
//     } else if (i % 5 == 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }

// // example 19
// var rows = +(prompt("Enter number of rows:"));
// for (var i = 1; i <= rows; i++) {
//     var line = "";
//     for (var j = 1; j <= i; j++) {
//         line = line + "*";
//     }
//     console.log(line);
// }

// // example 20
// var num = prompt("Enter a number:");
// var sum = 0;
// for (var i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }
// console.log("Sum of digits: " + sum);