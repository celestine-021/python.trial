function factorial(n) {
    if (n < 0) {
        throw new Error("Negative input not allowed");
    }
    if (n === 0 || n === 1) {
        return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

try {
    console.log(factorial(5)); // Output: 120
    console.log(factorial(-1)); // This will throw an error
} catch (error) {
    console.error(error.message); // Output: Negative input not allowed
}           