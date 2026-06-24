// Operators

// 1. Arithmetic operator
// 2. Assignment operator
// 3. Comparison operator
// 4. Logical operator

//? 1. Arithmetic operator
//  + ,- ,*, /, %, **
// + => sum
// - => difference
// * => multiply
//  / => divide
// % => modulus(remainder)
// ** => power

// let x = 5;
// let y = 2;
// let z = 3;
// console.log(x ** y);

//  calculate 3x + 4y -z
// console.log(3 * x + 4 * y - z);

//  calculate remainder when we divide 25 by 2
// console.log(25 % 2);

// let amount =25  is in dollar , convert it to cents.
// let amount = 99;
// let cents = amount * 100;
// console.log(`${amount} dollar = ${cents} cents.`);

// ?2 Assignment operator

// = , +=, -=, *=, /=, %=, **=

// let x = 99;
// let x = 5;
// x += 2; // x=x+2

// console.log(x);

// let a = 25;
// a /= 5;
// console.log(a);

// const b = 99;
// b = 100;
// let x = 77;
// Increase x by 3 using assignment operator

// x += 3;
// console.log(x);

// ?3. Comparison operator
//  we compare any two values
//  results in boolean

//  ==, ===, !=, !==, <, >, <=, >=

//  == => compares if both variable has same value (weak comparison)
// === => compares both value and type (strict comparison)
// let a = 5;
// let b = '5';
// console.log(a === b);

// let x = 'Nepal';
// let y = 'nepal';
// console.log(x === y);

//  !=
// let x = 5;
// let y = 7;
// console.log(x !== y);

// console.log(25 >= 15);

// const res = Number('hello'); //NaN
// console.log(typeof res);

// Logical operator
// AND(&&) , OR(||), NOT(!)
// && => ampersand
// || => pipe
// ! => exclamation

// let passMarks = 32;

// let obtainedMark = 45;

// let hasPassedExam = obtainedMark >= passMarks;

// let curriculumPoints = 10;
// let baseCurriculumPoints = 15;
// let isActiveStudent = curriculumPoints >= baseCurriculumPoints;

// const hasStudentGraduated = hasPassedExam || isActiveStudent;

// Let a=2,b=-3,c=5,d=10,e=9. Calculate
// a>b AND c<=d
// a+b<c OR d*a>=c
// (a**c===d AND d===e+a-1)  OR d % e!==1
// 2^a+b>d OR c-d>b

let a = 2;
let b = -3;
let c = 5;
let d = 10;
let e = 9;

// console.log(a > b && c <= d); // 2>-3 && 5<=10

// console.log((a ** c === d && d === e + a - 1) || d % e !== 1);

// const c3 = d % e !== 1; //false

// console.log(d % e);

let condition1 = 25 === '25';

console.log(!condition1);
