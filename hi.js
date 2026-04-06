/* //first 10 numbers

/* function numbers(){
  for(let i = 0; i<=10; i++){
    console.log(i);
  }
}
numbers(); */

//printing even num betveen 1 to 50

/* function even(){
  for(let i = 2; i<=50; i=i+2){
    console.log(i);
  }
}
even(); */

//function for adding two numbers 

/* function add(one, two){
  let c=one+two;
  console.log(c);
}
add(5,10); */


//reverse the string
/* let str = "hello";
let reversed = str.split("").reverse().join("");

console.log(reversed); // "olleh" */


//check num is even or odd
/* let num = 7;

if (num % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}
 */

//sum of an array 

/* let arr = [1, 2, 3, 4, 5];

let sum = arr.reduce((total, current) => total + current, 0);

//using foreach

console.log(sum); 

let arr1 = [10, 20, 30, 40];

arr1.forEach(item => console.log(item)); */

//converting sring to num
/*let num = "123"
let convert = Number(num);
console.log(convert);

//count vowel

let str = "javascript";
let count = 0;
let vowels = "aeiouAEIOU";

for (let char of str) {
  if (vowels.includes(char)) {
    count++;
  }
}

console.log(count); // 3

 */

//return square of num


// function square(num) {
//   return num * num;
// }

// console.log(square(5)); // 25


//Array 

//remove duplicates 
let arr = [1, 2, 2, 3, 4, 4];
let result = [];

arr.forEach(item => {
  if (!result.includes(item)) {
    result.push(item);
  }
});

console.log(result); // [1, 2, 3, 4]

//largest num

let arr8 = [3, 7, 1, 9, 5];
let max = arr8[0];

arr.forEach(num => {
  if (num > max) {
    max = num;
  }
});

console.log(max); // 9

//filter
let arr9 = [1, 2, 3, 4, 5, 6];
let evens = arr9.filter(num => num % 2 === 0);

console.log(evens); // [2, 4, 6]

//map
let arr10 = [1, 2, 3, 4];
let squares = arr10.map(num => num * num);

console.log(squares); // [1, 4, 9, 16]

//merge
let arr1 = [1, 2];
let arr2 = [3, 4];

let merged = arr1.concat(arr2);

console.log(merged); // [1, 2, 3, 4]

//cover objects of keys 
let obj = { a: 1, b: 2, c: 3 };
let keys = Object.keys(obj);

console.log(keys); // ["a", "b", "c"]

//palindrome check 
let word = "racecar";
let reversed = word.split("").reverse().join("");

console.log(word === reversed); // true

//swap
let a = 5, b = 10;

a = a + b;
b = a - b;
a = a - b;

console.log(a, b); // 10 5

//factorial 
let num = 5;
let fact = 1;

for (let i = 1; i <= num; i++) {
  fact *= i;
}

console.log(fact); // 120

//word frequency

let sentence = "this is a test this is";
let words = sentence.split(" ");
let freq = {};

words.forEach(word => {
  if (freq[word]) {
    freq[word]++;
  } else {
    freq[word] = 1;
  }
});

console.log(freq);
// { this: 2, is: 2, a: 1, test: 1 }


//flatten the array



let flat = [1, [2, [3, [4, 5]], 6]]

let res = flat.flat(Infinity)
console.log(res)

//counter with closure

const createCounter = (start = 0) => {
  let count = start;
  return {
    increment: () => ++count,
    decrement: () => --count,
    value: () => count
  };
};

const c = createCounter(5);
console.log(c.value());      // 5
console.log(c.increment());  // 6
console.log(c.decrement());  // 5


//Sort array of objects by age
let people = [
  { name: 'Alice', age: 30 },
  { name: 'Bob', age: 22 },
  { name: 'Carol', age: 25 }
];

people.sort((a, b) => a.age - b.age); // ascending by age
console.log(people);

//custom map function
function myMap(arr, fn) {
  const res = [];
  for (let i = 0; i < arr.length; i++) {
    res.push(fn(arr[i], i, arr));
  }
  return res;
}

console.log(myMap([1,2,3], x => x * 2))