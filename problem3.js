// Program to count vowels in a given string

let str = "Hello World";
let count = 0;
let vowels = "aeiouAEIOU";

for (let i = 0; i < str.length; i++) {
  if (vowels.includes(str[i])) {
    count++;
  }
}

console.log(`Total number of vowels: ${count}`);
