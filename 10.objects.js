// objects
// KISS  => Keep it Simple Stupid
//  key -value pair

//  employee
// let employeeName = 'Ram Bahadur';
// let employeeAddress = 'Kathmandu';
// let employeeJoinedDate = '2024/01/01';

// let employee1 = {
//   name: 'Ram Bahadur',
//   address: 'Ktm',
//   joinedDate: '2025/01/01',
// };

// let employee2 = {
//   name: 'Krishna Bahadur',
//   address: 'Bkt',
//   joinedDate: '2021/01/01',
// };

// console.log(employee1);
// console.log(typeof employee1);

// CRUD =>
// C => Create, Add, Insert
// R => Read, Retrieve
// U => Update, Edit
// D => Delete, Remove

// const movie = {
//   name: 'Interstellar',
//   budget: '32 million',
//   isBlockBuster: true,
//   duration: 220, //min
// };

// console.log(
//   `${movie.name} is a great movie and its duration is ${movie['duration']} minutes.`
// );

//  Read operation
//  square operator, dot operator
// console.log(movie['name']);
// console.log(movie.duration);

// Add operation
// movie.leadActor = 'Rajesh Hamal';
// console.log(movie);
// movie['leadActor'] = 'Nikhil Uprety';
// console.log(movie);

// Update
// Upsert => Update or Insert
// movie.name = '3 Idiots';
// console.log(movie);

// Delete
// delete movie['name'];

// console.log(movie);

// ? Nested object
// Object inside an object

let person = {
  firstName: 'Amun',
  lastName: 'Timilsina',
  contactNumber: '9854656565',
  address: {
    permanent: 'Ktm',
    temporary: 'Brt',
  },
};

console.log(person.firstName);
console.log(person['lastName']);
console.log(person.address.permanent);
console.log(person['address']['temporary']);
console.log(person.address['permanent']);

delete person.address.temporary;

console.log(person);
