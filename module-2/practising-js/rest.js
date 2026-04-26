//rest packs values into a single array
function sum(...numbers){
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1,2,3,4,5)); //output is 15 because it adds all the numbers in the array starting with an initial value of 0.
//which is 0+1+=1,0+1+2=3,0+1+2+3=6,0+1+2+3+4=10,0+1+2+3+4+5=15

//rest in functions
function addition(...numbers){
    
    return numbers;
}

console.log(addition(1,2,3,4,5)); //output is [1,2,3,4,5] because the rest operator packs the individual numbers into a single array called numbers.

//rest in destructuring array
const arr=[1,2,3,4,5];
const [first, second, ...rest]=arr;

console.log(first); //output is 1 because it assigns the first element of the array to the variable first.
console.log(second); //output is 2 because it assigns the second element of the array to the variable second.
console.log(rest); //output is [3,4,5] because it packs the remaining elements of the array into a single array called rest.

//rest in destructuring objects
const person={
    name:'John',
    age:30,
    city:'New York'
};

const {name,...restOfPerson}=person;

console.log(name); //output is John because it assigns the value of the name property to the variable name.
console.log(restOfPerson); //output is {age:30, city:'New York'} because it packs the remaining properties of the object into a single object called restOfPerson.  
// rest in  objects
const user={
    username:'celestine',
    email:'celestine.student@moringaschool.com'
};

function displayUserInfo({username,...rest}){
    console.log(username); //output is celestine because it assigns the value of the username property to the variable username.
    console.log(rest); //output is {email:'celestine.student@moringaschool.com'} because it packs the remaining properties of the object into a single object called rest.
}
displayUserInfo(user);  