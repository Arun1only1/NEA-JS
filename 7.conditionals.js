//  sequential flow

//  if
// if ..else
// if .. else if ..else
// switch
// ternary

// let x = 2;

// let y = 3;

// if (x < y) {
//   console.log(x + y);
// }

// syntax
// if (condition){
//   some code
// }

// if (55 > 100) {
//   console.log('Hello World');
// }

// check if a number is positive or not
// let x = 2;

// if (x > 0) {
//   console.log('Positive number');
// }

// syntax
// if (condition) {
// some code here
// } else {
// some code here
// }

// positive or not positive number
// let x = -25;

// if (x > 0) {
//   console.log('This is a +ve number');
// } else {
//   console.log('This is NOT a +ve number');
// }

//  ?check if a number is ODD or EVEN

// let num = 22;
// let remainder = num % 2; //0

// if (remainder === 0) {
//   console.log('EVEN Number');
// } else {
//   console.log('ODD Number');
// }

// ? Find the largest of two different numbers.

// let num1 = 5;
// let num2 = -7;

// if (num1 > num2) {
//   console.log('Num1 is largest.');
// } else {
//   console.log('Num2 is largest.');
// }

// ?check if a number is positive, negative or zero.
//  syntax
// if (condition1) {
// some code here
// } else if (condition2) {
// some code here
// } else if (condition3) {
// some code here
// } else {
// some code here
// }

// let num = 0;
// if (num < 0) {
//   console.log('Negative number');
// } else if (num > 0) {
//   console.log('Positive number');
// } else {
//   console.log('This is zero.');
// }

// ?check if a variable is number or not
// let x = 78;

// if (typeof x === 'number') {
//   console.log('This is a number');
// } else {
//   console.log('This is not a number');
// }

// console.log(typeof x);

// ? 4.Find the largest of three numbers.

// let x = 22;
// let y = 6;
// let z = 101;

// if (x > y && x > z) {
//   console.log('X is largest');
// } else if (y > z) {
//   console.log('Y is largest');
// } else {
//   console.log('Z is largest');
// }

// Ternary
// short hand syntax of if..else

// let num = 55;
// let remainder = num % 2; //0

// if (remainder === 0) {
//   console.log('EVEN Number');
// } else {
//   console.log('ODD Number');
// }

// syntax
// expression? true_case: false_case

// remainder === 0 ? console.log('EVEN') : console.log('ODD');

// switch => multiple choice question

// syntax
// switch(expression){
//   case 1:
//     code here
//     break;

//     case 2:
//       code here
//       break

//       default:
// }

let dayNumber = 75;

switch (dayNumber) {
  case 1:
    console.log('Sunday');
    break;

  case 2:
    console.log('Monday');
    break;

  case 3:
    console.log('Tuesday');
    break;

  case 4:
    console.log('Wednesday');
    break;

  case 5:
    console.log('Thursday');
    break;

  case 6:
    console.log('Friday');
    break;

  case 7:
    console.log('Saturday');
    break;

  default:
    console.log('Invalid day number');
}
