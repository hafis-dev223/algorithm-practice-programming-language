function twoSum(numbers, target) {
  for (let left = 0, right = numbers.length - 1; left < right; ) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) {
      return [numbers[left], numbers[right]];
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
}

console.log(twoSum([2, 7, 11, 15], 9));
// [2, 7]

console.log(twoSum([1, 3, 4, 6, 8], 10));
// [2, 5]

console.log(twoSum([1, 2, 3, 4, 5], 8));
// [3, 5]
