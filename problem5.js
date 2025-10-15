let str = "eeegghyertyhjh";
let ch = "e";
let count = 0;

for (let i = 0; i < str.length; i++) {
  if (str[i] == ch) {
    count = count + 1;
  }
}

console.log(`'${ch}' appears ${count} times`);
