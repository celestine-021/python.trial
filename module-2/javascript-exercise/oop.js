class student {
    constructor(name, age, grade) {
        this.name = name;
        this.age = age;
        this.grade = grade;
    }
    checkGrade() {
        if (this.grade >= 60) {
            return "Pass";
        } else {
            return "Fail";
        }
    }
}

const student1 = new student("Alice", 20, 85);
const student2 = new student("Bob", 22, 55);

console.log(student1.name + " is " + student1.checkGrade()); // Alice is Pass
console.log(student2.name + " is " + student2.checkGrade()); // Bob is Fail 