function isSorted(numbers) {
  for (let i = 0; i < numbers.length - 1; i++) {
    if (numbers[i] > numbers[i + 1]) {
      return false;
    }
  }

  return true;
}

console.log(isSorted([1, 2, 3, 4, 5]));
// true

console.log(isSorted([1, 2, 2, 3, 4]));
// true

console.log(isSorted([5, 4, 3, 2, 1]));
// false

console.log(isSorted([1, 3, 2, 4, 5]));
// false

console.log(isSorted([10]));
// true

console.log(isSorted([]));
// true
