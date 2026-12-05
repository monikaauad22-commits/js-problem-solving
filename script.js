let name = prompt("Enter your name:");
let age = Number(prompt("Enter your age:"));
let birthYear = new Date().getFullYear() - age;
console.log(`Hello ${name}! You are ${age} years old and you were born around ${birthYear}`);

let egp = Number(prompt("Enter the amount in EGP:"));
let usdRate = 47.22;
let eurRate = 54.35;
let gbpRate = 61.95;
let usd = (egp / usdRate).toFixed(2);
let eur = (egp / eurRate).toFixed(2);
let gbp = (egp / gbpRate).toFixed(2);
console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP`);

let number = Number(prompt("Enter a number:"));
if (number % 2 === 0) {
  console.log(`${number} is an even number`);
} else {
  console.log(`${number} is an odd number`);
}

let hour = 14;
if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
  console.log("Good evening!");
}

let score1 = Number(prompt("Enter score 1:"));
let score2 = Number(prompt("Enter score 2:"));
let score3 = Number(prompt("Enter score 3:"));
let average = (score1 + score2 + score3) / 3;
let status;
if (average >= 50) {
  status = "Pass";
} else {
  status = "Fail";
}
console.log(`Average: ${average.toFixed(2)}, Status: ${status}`);

let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));
let operator = prompt("Enter an operator (+, -, *, /):");
switch (operator) {
  case "+":
    console.log(`${num1} + ${num2} = ${num1 + num2}`);
    break;
  case "-":
    console.log(`${num1} - ${num2} = ${num1 - num2}`);
    break;
  case "*":
    console.log(`${num1} * ${num2} = ${num1 * num2}`);
    break;
  case "/":
    console.log(`${num1} / ${num2} = ${num1 / num2}`);
    break;
  default:
    console.log("Invalid operator");
}

let tableNumber = Number(prompt("Enter a number:"));
for (let i = 1; i <= 10; i++) {
  console.log(`${tableNumber} x ${i} = ${tableNumber * i}`);
}

let evenNumbers = "";
for (let i = 2; i <= 10; i += 2) {
  evenNumbers += i;
}
console.log(evenNumbers);

let factorial = 1;
for (let i = 1; i <= 5; i++) {
  factorial = factorial * i;
}
console.log(factorial);

let n = 1;
while (n * n <= 50) {
  n++;
}
console.log(n);

let a = Number(prompt("Enter the first number:"));
let b = Number(prompt("Enter the second number:"));
a = a + b;
b = a - b;
a = a - b;
console.log(`After Swapping: num1=${a}, num2=${b}`);

let userAge = Number(prompt("Enter your age:"));
let hasTicket = prompt("Do you have a ticket? (yes/no)") === "yes";
let canEnter = userAge >= 18 || hasTicket;
console.log(`Access granted: ${canEnter}`);

let x = Number(prompt("Enter the first number:"));
let y = Number(prompt("Enter the second number:"));
let z = Number(prompt("Enter the third number:"));
if (x > y) {
  if (x > z) {
    console.log(`Largest number is: ${x}`);
  } else {
    console.log(`Largest number is: ${z}`);
  }
} else {
  if (y > z) {
    console.log(`Largest number is: ${y}`);
  } else {
    console.log(`Largest number is: ${z}`);
  }
}

let hours = Number(prompt("Enter hours worked:"));
let rate = Number(prompt("Enter hourly rate:"));
let regular;
let overtime;
if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * rate * 1.5;
} else {
  regular = hours * rate;
  overtime = 0;
}
let total = regular + overtime;
console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);

let weight = Number(prompt("Enter your weight in kg:"));
let height = Number(prompt("Enter your height in meters:"));
let bmi = weight / (height * height);
let category;
if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}
console.log(`BMI: ${bmi.toFixed(2)} - ${category}`);

let amount = Number(prompt("Enter the purchase amount:"));
let tax = amount * 0.1;
let discount = 0;
if (amount > 100) {
  discount = amount * 0.05;
}
let finalPrice = amount + tax - discount;
console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`);

let operation = prompt("Choose an operation (1: Balance, 2: Withdraw, 3: Deposit):");
let currentBalance = Number(prompt("Enter your current balance:"));
switch (operation) {
  case "1":
    console.log(`Your balance is: $${currentBalance}`);
    break;
  case "2": {
    let withdrawAmount = Number(prompt("Enter the amount to withdraw:"));
    if (withdrawAmount > currentBalance) {
      console.log("Insufficient balance");
    } else {
      currentBalance = currentBalance - withdrawAmount;
      console.log(`Withdrew $${withdrawAmount}. New balance: $${currentBalance}`);
    }
    break;
  }
  case "3": {
    let depositAmount = Number(prompt("Enter the amount to deposit:"));
    currentBalance = currentBalance + depositAmount;
    console.log(`Deposited $${depositAmount}. New balance: $${currentBalance}`);
    break;
  }
  default:
    console.log("Invalid operation");
}

let fizzBuzz = "";
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    fizzBuzz += "FizzBuzz ";
  } else if (i % 3 === 0) {
    fizzBuzz += "Fizz ";
  } else if (i % 5 === 0) {
    fizzBuzz += "Buzz ";
  } else {
    fizzBuzz += i + " ";
  }
}
console.log(fizzBuzz);

let rows = Number(prompt("Enter the number of rows:"));
for (let i = 1; i <= rows; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += "*";
  }
  console.log(line);
}

let digits = prompt("Enter a number:");
let sum = 0;
for (let i = 0; i < digits.length; i++) {
  sum = sum + Number(digits[i]);
}
console.log(`Sum of digits: ${sum}`);
