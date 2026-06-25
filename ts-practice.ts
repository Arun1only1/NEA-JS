//  javascript with type
// string
// number
// boolean
// null
// undefined

// let temp: number = 45;
// temp = 78;
// console.log(temp);

// let countryName: string = 'Nepal';
// throws ts error
// countryName = true;
// countryName = 25;

// console.log(countryName);

// const sayHi = (name: string) => {
//   console.log(`Hi, ${name}`);
// };

// sayHi('Reena');

// let x: number = 55;

// let isEngineer: boolean = false;

// object

// interface IPerson {
//   name: string;
//   isAdult: boolean;
//   address: string | null;
//   marks: number;
// }

// let person: IPerson = {
//   name: 'Minal Shrestha',
//   isAdult: false,
//   address: null,
//   marks: 32,
// };

// let person2: IPerson = {
//   name: 'Reema',
//   address: 'Bkt',
//   isAdult: true,
//   marks: 32,
// };
// console.log(person2);

// const scoreList: number[] = [2, 3, 4, 5, 1];

// const choiceList: [number, number] = [2, 3];

interface IPlayer {
  name: string;
  game: 'Football' | 'Cricket' | 'Baseball';
  age?: number; // ? means optional field(not mandatory)
  contactNumber?: string | number | null;
}

const player1: IPlayer = {
  name: 'Mbappe',
  game: 'Cricket',
  age: 27,
};

const player2: IPlayer = {
  name: 'Virat',
  game: 'Cricket',
};
