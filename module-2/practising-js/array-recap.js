let numbers= [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


//map
//arr_name.arra_method(callbackfn)

let num_square=numbers.map(function(num){
    return num**2
});

console.log(num_square);

//filter  (apa you can also use an arrow function)
let even_numbers=numbers.filter(function(num){
    return num%2===0
});

console.log(even_numbers);

//filter using arrow function
let odd_numbers=numbers.filter(num => num%2!==0);
console.log(odd_numbers);

//find
let first_even_number=numbers.find(function(num){
    return num%2===0
});

console.log(first_even_number);

//reduce
let sum_of_numbers=numbers.reduce(function(total, num){
    return total + num  
}, 0);

console.log(sum_of_numbers);
//its output is 55 because it adds all the numbers in the array starting with an initial value of 0.
//which is 0+1+=1,0+1+2=3,0+1+2+3=6,0+1+2+3+4=10,0+1+2+3+4+5=15,0+1+2+3+4+5+6=21,0+1+2+3+4+5+6+7=28,0+1+2+3+4+5+6+7+8=36,0+1+2+3+4+5+6+7+8+9=45,0 + 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 = 55

// for Each
numbers.forEach(function(num){
    console.log(num *10);
});
