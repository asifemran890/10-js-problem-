// Problem 1: Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("hello")); // "olleh"

// Problem 2: Count Vowels in a String
function countVowels(str) {
  const matches = str.match(/[aeiouAEIOU]/g);
  return matches ? matches.length : 0;
}
console.log(countVowels("programming")); // 3

// Problem 3: Check for Palindrome
function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === clean.split("").reverse().join("");
}
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false

// Problem 4: Find the Maximum Number
function findMax(arr) {
  return Math.max(...arr);
}
console.log(findMax([5, 1, 9, 3])); // 9

// Problem 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // [1, 2, 3, 4]

// Problem 6: Sum of All Numbers in an Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(sumArray([1, 2, 3, 4])); // 10

// Problem 7: Find Even Numbers in an Array
function findEvens(arr) {
  return arr.filter((num) => num % 2 === 0);
}
console.log(findEvens([1, 2, 3, 4, 5, 6])); // [2, 4, 6]

// Problem 8: Capitalize First Letter of Each Word
function capitalizeWords(str) {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
console.log(capitalizeWords("hello world")); // "Hello World"

// Problem 9: Find the Factorial of a Number (using a loop)
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5)); // 120

// Problem 10: PingPong Challenge
function pingPongChallenge() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}
pingPongChallenge();
/* Output:
1
2
Ping
4
Pong
Ping
7
8
Ping
Pong
11
Ping
13
14
PingPong
16
17
Ping
19
Pong
*/
