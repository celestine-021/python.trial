//for loop syntax
// for(initiatalstate/start; condition; increment/decrement/step){
//block of code to be executed
// }
let numbers= [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; //length of this array is 10, so the last index is 9

for(let i=0; i<numbers.length; i++){
    console.log(numbers[i]);
}

//for...of loop syntax
for(let number of numbers){
    console.log(number**2)
}
//for...in loop syntax
const person={
    name:'John',
    age:30,
    city:'New York'
};

for(let key in person){
    console.log(key); //output is name, age, city because it iterates over the keys of the object.
    console.log(person[key]); //output is John, 30, New York because it accesses the values of the object using the keys.
}   

//for loop with arrays
let fruits=["apple", "banana", "orange", "grape", "kiwi"];

for(let i=0; i<fruits.length; i++){
    console.log(fruits[i]);
}

//for...of loop with arrays
for(let fruit of fruits){
    console.log(fruit);
}

//for...in loop with arrays
for(let index in fruits){
    console.log(index); //output is 0, 1, 2, 3, 4 because it iterates over the indices of the array.
    console.log(fruits[index]); //output is apple, banana, orange, grape, kiwi because it accesses the values of the array using the indices.
}