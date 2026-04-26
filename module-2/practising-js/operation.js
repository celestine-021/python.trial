function addNumbers(num1, num2) {
    let sum = num1 + num2;
    console.log(sum);
}
addNumbers(5, 10);

    
function multiplyNumbers(num1, num2) {
    let product = num1 * num2;
    console.log(product);
}
multiplyNumbers(5, 10);

function divideNumbers(num1, num2) {
    if (num2 !== 0) {
        let quotient = num1 / num2;
        console.log(quotient);
    } else {
        console.log("Cannot divide by zero.");
    }
}
divideNumbers(10, 5);
divideNumbers(10, 0);