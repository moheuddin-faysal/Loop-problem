let str = "hello world";
let result = "";

for (let i = 0; i < str.length; i++) {
  let ch = str[i];

  // check if character is small letter (a-z)
  if (ch >= "a" && ch <= "z") {
    // convert to uppercase manually using ASCII
    let upperChar = String.fromCharCode(ch.charCodeAt(0) - 32);
    result = result + upperChar;
  } else {
    result = result + ch; // keep same if not lowercase
  }
}

console.log("Uppercase string:", result);
