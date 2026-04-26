let student={
    first_name: "Celestine",
    middle_name: "wangari",
    age: 21,
    gender:"female",
    occupation:"student",
    address:{
        zipcode:"00100",
        city:"Nairobi",
    },
    friends:["Alice", "Bob", "Charlie"],
}

//dot notation
console.log(student.occupation)
console.log(student.friends[1])

//bracket notation
console.log(student["address"]["zipcode"])
console.log(student["friends"][2])

//object methods
//Object.keys()
console.log(Object.keys(student))

//Object.values()
console.log(Object.values(student))

//adding new key value pair to the object
student.hobby="coding";
console.log(student)

//object iteration
//for...of loop
for(let key of Object.keys(student)){
    console.log(key)
}

for(let value of Object.values(student)){
    console.log(value)
}

//for...in loop
for(let key in student){        
    console.log(key)
    console.log(student[key])
}