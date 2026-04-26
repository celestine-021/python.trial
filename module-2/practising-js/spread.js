const nums=[1,2,3,4,5];
//spread unpacks into individual elements
//spread
let students=["Alice", "Bob", "Charlie"];   
let newStudents=["David", "Eve", ...students];

console.log(newStudents);

//spread in function calls
function sum(a,b,c,d,e){
    return a+b+c+d+e;
}

const number=[1,2,3,4,5];
const results=sum(...numbers);

console.log(result);
//spread operator
const newNums=[...nums,6,7,8,9,10];

console.log(newNums);

//copying an array using spread operator
const arr1=[1,2,3];
const arr2=[...arr1];

console.log(arr2);

//merging arrays using spread operator
const a=[1,2,3];
const b=[4,5,6];

const mergedArray=[...a,...b];

console.log(mergedArray);

//spread operator with objects
const person1={
    name:'John',
    age:30
};
const updatedPerson={
    ...person1,
    age:31
};
console.log(updatedPerson);

//merging objects using spread operator
const letter ={x:1};
const letter2 ={y:2};

const mergedObject={...letter,...letter2};

console.log(mergedObject);

//spread operator with functions
const numbers=[1,2,3];

function sum(a,b,c){
    return a+b+c;
}

const result=sum(...numbers);

console.log(result);