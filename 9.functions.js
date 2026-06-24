// functions
//  block of reusable code which performs specific task

// syntax
// function function_name(){
//   some code here
// }

// let role = 'student';
// function sayHi(name, role) { //parameter
//   console.log(`Hi ${name} , you're my ${role}`);
// }

// sayHi('Rohan', 'SSE'); // argument

// create a function which accepts two numbers and returns sum

// function calculateSum(x, y) {
//   return x + y;
// }

// let result = calculateSum(20, 33); //5
// console.log(result);

//  ?create a function which accepts firstName and lastName and returns fullName

// const fullName = getFullName('Arun', 'Chapagain');
// const fullName = getFullName('Sahaja', 'Shrestha');

// function getFullName(firstName, lastName) {
//   return `${firstName} ${lastName}`;
// }

// console.log(fullName);

// ? arrow function =>
// ? Arrow functions cannot be hoisted
// syntax
//  ()=> {};

// const sayHello = (user) => {
//   console.log(`Hello ${user}`);
// };

// sayHello('Anil');

// const getSum = (x, y) => x + y;

// const res = getSum(5, 7);

// console.log(res);

//? create a function which accepts a number,and returns whether the number is odd or even

// const checkOddOrEven = (num) => {
//   let remainder = num % 2;

//   if (remainder === 0) {
//     return 'EVEN';
//   } else {
//     return 'ODD';
//   }
// };

const checkOddOrEven = (num) => (num % 2 === 0 ? 'EVEN' : 'ODD');

const res = checkOddOrEven(15);
console.log(res);
