// Problem 1: Count Characters in a String

let str = prompt("Enter a string:");
let count = 0;

for (let i in str) {
    count++;
}

console.log("Total characters:", count);