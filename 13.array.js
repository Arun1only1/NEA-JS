// array

// collection of items
//  array can be of mixed types.. but mixed types does not make sense in real world
// let numList = [1, 'arun', true, null, undefined];
// console.log(numList);

// console.log(numList[2]);

//  index
//  array are 0 indexed

// const numList = {
//   0: 1,
//   1: 'arun',
//   2: true,
//   3: null,
//   4: undefined,
// };

// console.log(numList[3]);

const countryList = ['Nepal', 'India', 'China', 'Argentina', 'Germany'];

// console.log(countryList[0]);
// console.log(countryList[1]);
// console.log(countryList[2]);
// console.log(countryList[3]);
// console.log(countryList[4]);

// length of array
// console.log(countryList.length);

for (let i = 0; i < countryList.length; i++) {
  console.log(countryList[i]);
}
