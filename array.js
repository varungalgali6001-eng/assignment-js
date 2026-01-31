let array1 = [14, 0, 21, 3, 42];
let array2 = [38, 51, 6, 7, 85, 13];

let result = [];
let maxLen = Math.max(array1.length, array2.length);

for (let i = 0; i < maxLen; i++) {
  let a = (i < array1.length) ? array1[i] : 0;
  let b = (i < array2.length) ? array2[i] : 0;
  result.push(a + b);
}

console.log(result);  // Expected Output: [4, 5, 8, 10, 12, 13]
