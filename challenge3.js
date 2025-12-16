// initializing counters for even and odd numbers
let evenNumCount = 0;
let oddNumCount = 0;

// for loop to iterate from 1 to 20;
for (let i = 1; i <= 20; i++) {
  // checking if the number is even or odd using the modulus operator
  if (i % 2 === 0) {
    console.log(i + " is even");
    evenNumCount++; //keeps the counter updated
  } else {
    console.log(i + " is odd");
    oddNumCount++; //keeps the counter updated
  }
}
// logs the final count for even and odd numbers using template literals
console.log(
  `summary: Even numbers: ${evenNumCount} Odd numbers: ${oddNumCount}`
);
