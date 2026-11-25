function countEven(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      count++;
    }
  }
  return count;
}

console.log(countEven([1, 2, 3, 4, 5, 6])); // 3
console.log(countEven([2, 4, 6, 8])); // 4
console.log(countEven([1, 3, 5, 7])); // 0
console.log(countEven([10])); // 1
