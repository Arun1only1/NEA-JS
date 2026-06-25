// ?WAP to print product of numbers from 1 to n
//  1 *2*3*4*5

// let product = 1; //6
// for (let i = 1; i <= 5; i++) {
//   product = product * i; //2*3
// }

// console.log(product);

// const calculateFactorial = (n) => {
//   let product = 1;

//   for (let i = 1; i <= n; i++) {
//     product = product * i;
//   }

//   return product;
// };

// const res = calculateFactorial(10);
// console.log(`Factorial of 10: ${res}`);

// const res2 = calculateFactorial(6);
// console.log(`Factorial of 6: ${res2}`);

//?  WAF that calculates the given number is prime or not.

let num = 70;
//  generate number between 1 and 7
// lets make a hypothesis: it is a prime

let isPrime = true;

for (let i = 2; i < num; i++) {
  let remainder = num % i;

  console.log(i);
  if (remainder === 0) {
    isPrime = false;
    break;
  }
}

console.log(isPrime);
// ? Task
// ? generate number from 10 to 100 and print like 10 is not prime, 11 is prime
