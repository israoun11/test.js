function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("hello")); 
// output: olleh

function countCharacters(str) {
    return str.length;
}

console.log(countCharacters("hello"));
// output: 5

function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

console.log(capitalizeWords("hello world"));
// output: Hello World

function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

console.log(findMax([1, 5, 3])); // 5
console.log(findMin([1, 5, 3])); // 1

function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3]));
// output: 6

function filterArray(arr) {
    return arr.filter(num => num > 3);
}

console.log(filterArray([1, 5, 2, 8]));
// output: [5, 8]

function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log(factorial(5));
// output: 120

function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i < num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}

console.log(isPrime(7));
// true

function fibonacci(n) {
    let fib = [0, 1];

    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }

    return fib;
}

console.log(fibonacci(6));
// output: [0, 1, 1, 2, 3, 5]